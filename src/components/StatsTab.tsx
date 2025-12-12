import { Calendar, Music, ListMusic, TrendingUp, Star, Award } from 'lucide-react';
import { AppData } from '@/types';

interface StatsTabProps {
  data: AppData;
}

export function StatsTab({ data }: StatsTabProps) {
  const attendedEvents = data.events.filter(e => e.attended);
  const totalConcerts = attendedEvents.filter(e => e.type === 'concert').length;
  const totalFestivals = attendedEvents.filter(e => e.type === 'festival').length;
  
  const songCounts: Record<string, number> = {};
  const artistPerformanceCounts: Record<string, number> = {};
  
  data.events.forEach(event => {
    if (!event.attended) return;
    
    event.artists.forEach(performance => {
      if (performance.attended || event.attended) {
        artistPerformanceCounts[performance.artistId] = 
          (artistPerformanceCounts[performance.artistId] || 0) + 1;
        
        performance.setlist.forEach(song => {
          const key = `${performance.artistId}::${song.title}`;
          songCounts[key] = (songCounts[key] || 0) + 1;
        });
      }
    });
  });

  const totalUniqueSongs = Object.keys(songCounts).length;
  const totalSongPlays = Object.values(songCounts).reduce((a, b) => a + b, 0);
  const uniqueArtistsSeen = Object.keys(artistPerformanceCounts).length;

  const mostSeenArtistId = Object.entries(artistPerformanceCounts)
    .sort(([, a], [, b]) => b - a)[0]?.[0];
  const mostSeenArtist = data.artists.find(a => a.id === mostSeenArtistId);
  const mostSeenCount = mostSeenArtistId ? artistPerformanceCounts[mostSeenArtistId] : 0;

  const topSongs = Object.entries(songCounts)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10)
    .map(([key, count]) => {
      const [artistId, title] = key.split('::');
      const artist = data.artists.find(a => a.id === artistId);
      return { title, artist: artist?.name || 'Unknown', count };
    });

  const eventsByYear: Record<string, number> = {};
  attendedEvents.forEach(event => {
    const year = new Date(event.date).getFullYear().toString();
    eventsByYear[year] = (eventsByYear[year] || 0) + 1;
  });

  const years = Object.keys(eventsByYear).sort();
  const maxEvents = Math.max(...Object.values(eventsByYear), 1);

  return (
    <div className="space-y-8 animate-fade-in">
      <h2 className="text-2xl font-display font-bold">Your Stats</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        <div className="stat-card animate-slide-up" style={{ animationDelay: '0ms' }}>
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/20 flex items-center justify-center">
            <Calendar className="w-6 h-6 text-primary" />
          </div>
          <div className="text-3xl font-display font-bold mb-1">{totalConcerts}</div>
          <div className="text-sm text-muted-foreground">Concerts Attended</div>
        </div>

        <div className="stat-card animate-slide-up" style={{ animationDelay: '50ms' }}>
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-glow-secondary/20 flex items-center justify-center">
            <Star className="w-6 h-6 text-glow-secondary" />
          </div>
          <div className="text-3xl font-display font-bold mb-1">{totalFestivals}</div>
          <div className="text-sm text-muted-foreground">Festivals Attended</div>
        </div>

        <div className="stat-card animate-slide-up" style={{ animationDelay: '100ms' }}>
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent/20 flex items-center justify-center">
            <Music className="w-6 h-6 text-accent" />
          </div>
          <div className="text-3xl font-display font-bold mb-1">{uniqueArtistsSeen}</div>
          <div className="text-sm text-muted-foreground">Artists Seen</div>
        </div>

        <div className="stat-card animate-slide-up" style={{ animationDelay: '150ms' }}>
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-primary/20 flex items-center justify-center">
            <ListMusic className="w-6 h-6 text-primary" />
          </div>
          <div className="text-3xl font-display font-bold mb-1">{totalUniqueSongs}</div>
          <div className="text-sm text-muted-foreground">Unique Songs</div>
        </div>

        <div className="stat-card animate-slide-up" style={{ animationDelay: '200ms' }}>
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-glow-secondary/20 flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-glow-secondary" />
          </div>
          <div className="text-3xl font-display font-bold mb-1">{totalSongPlays}</div>
          <div className="text-sm text-muted-foreground">Total Song Plays</div>
        </div>

        <div className="stat-card animate-slide-up" style={{ animationDelay: '250ms' }}>
          <div className="w-12 h-12 mx-auto mb-4 rounded-xl bg-accent/20 flex items-center justify-center">
            <Award className="w-6 h-6 text-accent" />
          </div>
          <div className="text-3xl font-display font-bold mb-1">{totalConcerts + totalFestivals}</div>
          <div className="text-sm text-muted-foreground">Total Events</div>
        </div>
      </div>

      {mostSeenArtist && (
        <div className="glass-panel p-6 animate-slide-up">
          <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-primary" />
            Most Seen Artist
          </h3>
          <div className="flex items-center gap-4">
            <div className="w-20 h-20 rounded-xl overflow-hidden bg-muted">
              {mostSeenArtist.imageUrl ? (
                <img src={mostSeenArtist.imageUrl} alt={mostSeenArtist.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-glow-secondary/20">
                  <Music className="w-10 h-10 text-muted-foreground" />
                </div>
              )}
            </div>
            <div>
              <div className="font-display font-bold text-xl">{mostSeenArtist.name}</div>
              <div className="text-muted-foreground">
                Seen {mostSeenCount} time{mostSeenCount !== 1 ? 's' : ''}
              </div>
            </div>
          </div>
        </div>
      )}

      {years.length > 0 && (
        <div className="glass-panel p-6 animate-slide-up">
          <h3 className="font-display font-semibold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Events by Year
          </h3>
          <div className="space-y-4">
            {years.map(year => (
              <div key={year} className="flex items-center gap-4">
                <span className="w-12 text-sm text-muted-foreground">{year}</span>
                <div className="flex-1 h-8 bg-muted/30 rounded-lg overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-primary to-glow-secondary rounded-lg transition-all duration-500"
                    style={{ width: `${(eventsByYear[year] / maxEvents) * 100}%` }}
                  />
                </div>
                <span className="w-8 text-sm font-medium text-right">{eventsByYear[year]}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {topSongs.length > 0 && (
        <div className="glass-panel p-6 animate-slide-up">
          <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
            <ListMusic className="w-5 h-5 text-primary" />
            Most Heard Songs
          </h3>
          <div className="space-y-3">
            {topSongs.map((song, index) => (
              <div key={`${song.artist}-${song.title}`} className="flex items-center gap-4">
                <span className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-xs font-medium">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="font-medium truncate">{song.title}</div>
                  <div className="text-sm text-muted-foreground truncate">{song.artist}</div>
                </div>
                <span className="text-sm text-primary font-medium">{song.count}x</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {attendedEvents.length === 0 && (
        <div className="glass-panel p-12 text-center">
          <TrendingUp className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="font-display font-semibold text-lg mb-2">No Stats Yet</h3>
          <p className="text-muted-foreground">
            Start adding events and marking them as attended to see your stats
          </p>
        </div>
      )}
    </div>
  );
}
