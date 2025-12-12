import { useState } from 'react';
import { Plus, Music, X, Edit2, Trash2, Star, Calendar, ListMusic } from 'lucide-react';
import { Artist, AppData } from '@/types';
import { ImageUpload } from './ImageUpload';

interface ArtistsTabProps {
  data: AppData;
  onAddArtist: (artist: Artist) => void;
  onUpdateArtist: (id: string, updates: Partial<Artist>) => void;
  onDeleteArtist: (id: string) => void;
  onSetFavorite: (artistId: string) => void;
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function ArtistsTab({ data, onAddArtist, onUpdateArtist, onDeleteArtist, onSetFavorite }: ArtistsTabProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingArtist, setEditingArtist] = useState<Artist | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    imageUrl: '',
  });

  const resetForm = () => {
    setFormData({ name: '', imageUrl: '' });
    setEditingArtist(null);
    setShowForm(false);
  };

  const handleEdit = (artist: Artist) => {
    setFormData({
      name: artist.name,
      imageUrl: artist.imageUrl || '',
    });
    setEditingArtist(artist);
    setShowForm(true);
  };

  const handleSubmit = () => {
    if (!formData.name) return;

    const artistData: Artist = {
      id: editingArtist?.id || generateId(),
      name: formData.name,
      imageUrl: formData.imageUrl || undefined,
    };

    if (editingArtist) {
      onUpdateArtist(editingArtist.id, artistData);
    } else {
      onAddArtist(artistData);
    }
    resetForm();
  };

  const getArtistStats = (artistId: string) => {
    let totalConcerts = 0;
    let totalFestivals = 0;
    const songCounts: Record<string, number> = {};

    data.events.forEach(event => {
      const performance = event.artists.find(a => a.artistId === artistId);
      if (performance && (performance.attended || event.attended)) {
        if (event.type === 'concert') totalConcerts++;
        else totalFestivals++;

        performance.setlist.forEach(song => {
          songCounts[song.title] = (songCounts[song.title] || 0) + 1;
        });
      }
    });

    const uniqueSongs = Object.keys(songCounts).length;
    const totalSongPlays = Object.values(songCounts).reduce((a, b) => a + b, 0);

    return {
      totalConcerts,
      totalFestivals,
      uniqueSongs,
      totalSongPlays,
      songCounts,
    };
  };

  const selectedArtistData = selectedArtist ? data.artists.find(a => a.id === selectedArtist) : null;
  const selectedStats = selectedArtist ? getArtistStats(selectedArtist) : null;

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-display font-bold">Artists</h2>
        <button
          onClick={() => setShowForm(true)}
          className="glass-button flex items-center gap-2 text-primary"
        >
          <Plus className="w-4 h-4" />
          Add Artist
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
          <div className="glass-panel-solid p-6 w-full max-w-md animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display font-bold">
                {editingArtist ? 'Edit Artist' : 'Add New Artist'}
              </h2>
              <button onClick={resetForm} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Artist Image</label>
                <ImageUpload
                  currentImage={formData.imageUrl}
                  onUpload={(url) => setFormData({ ...formData, imageUrl: url })}
                  aspectRatio="square"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2">Artist Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="input-glass"
                  placeholder="Artist or band name"
                />
              </div>

              <button
                onClick={handleSubmit}
                disabled={!formData.name}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {editingArtist ? 'Save Changes' : 'Add Artist'}
              </button>
            </div>
          </div>
        </div>
      )}

      {selectedArtistData && selectedStats && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="glass-panel-solid p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in my-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-muted">
                  {selectedArtistData.imageUrl ? (
                    <img src={selectedArtistData.imageUrl} alt={selectedArtistData.name} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-glow-secondary/20">
                      <Music className="w-8 h-8 text-muted-foreground" />
                    </div>
                  )}
                </div>
                <div>
                  <h2 className="text-xl font-display font-bold">{selectedArtistData.name}</h2>
                  {data.profile.favoriteArtistId === selectedArtistData.id && (
                    <span className="text-xs text-primary flex items-center gap-1">
                      <Star className="w-3 h-3 fill-current" /> Favorite
                    </span>
                  )}
                </div>
              </div>
              <button onClick={() => setSelectedArtist(null)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <div className="stat-card">
                <div className="text-2xl font-display font-bold text-primary">{selectedStats.totalConcerts}</div>
                <div className="text-sm text-muted-foreground">Concerts</div>
              </div>
              <div className="stat-card">
                <div className="text-2xl font-display font-bold text-glow-secondary">{selectedStats.totalFestivals}</div>
                <div className="text-sm text-muted-foreground">Festivals</div>
              </div>
              <div className="stat-card">
                <div className="text-2xl font-display font-bold text-foreground">{selectedStats.uniqueSongs}</div>
                <div className="text-sm text-muted-foreground">Unique Songs</div>
              </div>
              <div className="stat-card">
                <div className="text-2xl font-display font-bold text-foreground">{selectedStats.totalSongPlays}</div>
                <div className="text-sm text-muted-foreground">Total Plays</div>
              </div>
            </div>

            {Object.keys(selectedStats.songCounts).length > 0 && (
              <div>
                <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                  <ListMusic className="w-5 h-5 text-primary" />
                  Songs Seen Live
                </h3>
                <div className="space-y-2 max-h-64 overflow-y-auto scrollbar-hide">
                  {Object.entries(selectedStats.songCounts)
                    .sort(([, a], [, b]) => b - a)
                    .map(([song, count]) => (
                      <div key={song} className="flex items-center justify-between bg-muted/30 rounded-lg px-4 py-2">
                        <span className="text-sm">{song}</span>
                        <span className="text-xs text-muted-foreground">{count}x</span>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {Object.keys(selectedStats.songCounts).length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <ListMusic className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>No songs recorded yet</p>
              </div>
            )}
          </div>
        </div>
      )}

      {data.artists.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {data.artists.map((artist) => {
            const stats = getArtistStats(artist.id);
            const isFavorite = data.profile.favoriteArtistId === artist.id;
            
            return (
              <div
                key={artist.id}
                className="glass-panel p-4 group animate-slide-up cursor-pointer hover:border-primary/30 transition-colors"
                onClick={() => setSelectedArtist(artist.id)}
              >
                <div className="relative mb-4">
                  <div className="aspect-square rounded-xl overflow-hidden bg-muted">
                    {artist.imageUrl ? (
                      <img src={artist.imageUrl} alt={artist.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-glow-secondary/20">
                        <Music className="w-12 h-12 text-muted-foreground" />
                      </div>
                    )}
                  </div>
                  
                  <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={(e) => { e.stopPropagation(); onSetFavorite(artist.id); }}
                      className={`p-2 rounded-lg backdrop-blur-sm ${isFavorite ? 'bg-primary text-primary-foreground' : 'bg-background/80 text-foreground hover:bg-primary/20'}`}
                    >
                      <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleEdit(artist); }}
                      className="p-2 rounded-lg bg-background/80 backdrop-blur-sm hover:bg-muted"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={(e) => { e.stopPropagation(); onDeleteArtist(artist.id); }}
                      className="p-2 rounded-lg bg-background/80 backdrop-blur-sm hover:bg-destructive/20 text-destructive"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <h3 className="font-display font-semibold truncate mb-1">{artist.name}</h3>
                <div className="flex items-center gap-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {stats.totalConcerts + stats.totalFestivals}
                  </span>
                  <span className="flex items-center gap-1">
                    <ListMusic className="w-3 h-3" />
                    {stats.uniqueSongs}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass-panel p-12 text-center">
          <Music className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="font-display font-semibold text-lg mb-2">No Artists Yet</h3>
          <p className="text-muted-foreground mb-4">Add your favorite artists to start tracking</p>
          <button
            onClick={() => setShowForm(true)}
            className="glass-button text-primary"
          >
            Add Your First Artist
          </button>
        </div>
      )}
    </div>
  );
}
