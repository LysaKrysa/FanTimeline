import { useState } from 'react';
import { Plus, Calendar, Music, Check, Heart, Edit2, Trash2, X, ChevronDown, ChevronUp, Star, FileText } from 'lucide-react';
import { Event, ArtistPerformance, AppData, Post } from '@/types';
import { ImageUpload } from './ImageUpload';

interface EventsTabProps {
  data: AppData;
  onAddEvent: (event: Event) => void;
  onUpdateEvent: (id: string, updates: Partial<Event>) => void;
  onDeleteEvent: (id: string) => void;
  onSetFavorite: (eventId: string) => void;
  onViewPost: (post: Post) => void;
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

export function EventsTab({ data, onAddEvent, onUpdateEvent, onDeleteEvent, onSetFavorite, onViewPost }: EventsTabProps) {
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    date: '',
    type: 'concert' as 'concert' | 'festival',
    venue: '',
    imageUrl: '',
    attended: false,
    wantedToAttend: false,
  });
  const [formArtists, setFormArtists] = useState<ArtistPerformance[]>([]);

  const now = new Date();
  const upcoming = data.events.filter(e => new Date(e.date) >= now).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  const past = data.events.filter(e => new Date(e.date) < now).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const resetForm = () => {
    setFormData({
      name: '',
      date: '',
      type: 'concert',
      venue: '',
      imageUrl: '',
      attended: false,
      wantedToAttend: false,
    });
    setFormArtists([]);
    setEditingEvent(null);
    setShowForm(false);
  };

  const handleEdit = (event: Event) => {
    setFormData({
      name: event.name,
      date: event.date,
      type: event.type,
      venue: event.venue || '',
      imageUrl: event.imageUrl || '',
      attended: event.attended,
      wantedToAttend: event.wantedToAttend,
    });
    setFormArtists(event.artists);
    setEditingEvent(event);
    setShowForm(true);
  };

  const handleSubmit = () => {
    if (!formData.name || !formData.date) return;

    const eventData: Event = {
      id: editingEvent?.id || generateId(),
      ...formData,
      artists: formArtists,
    };

    if (editingEvent) {
      onUpdateEvent(editingEvent.id, eventData);
    } else {
      onAddEvent(eventData);
    }
    resetForm();
  };

  const addArtistToForm = () => {
    setFormArtists([...formArtists, {
      artistId: '',
      setlist: [],
      attended: false,
      wantedToAttend: false,
    }]);
  };

  const updateFormArtist = (index: number, updates: Partial<ArtistPerformance>) => {
    const newArtists = [...formArtists];
    newArtists[index] = { ...newArtists[index], ...updates };
    setFormArtists(newArtists);
  };

  const removeFormArtist = (index: number) => {
    setFormArtists(formArtists.filter((_, i) => i !== index));
  };

  const addSongToArtist = (artistIndex: number) => {
    const newArtists = [...formArtists];
    newArtists[artistIndex].setlist.push({
      id: generateId(),
      title: '',
      order: newArtists[artistIndex].setlist.length + 1,
    });
    setFormArtists(newArtists);
  };

  const updateSong = (artistIndex: number, songIndex: number, title: string) => {
    const newArtists = [...formArtists];
    newArtists[artistIndex].setlist[songIndex].title = title;
    setFormArtists(newArtists);
  };

  const removeSong = (artistIndex: number, songIndex: number) => {
    const newArtists = [...formArtists];
    newArtists[artistIndex].setlist = newArtists[artistIndex].setlist.filter((_, i) => i !== songIndex);
    setFormArtists(newArtists);
  };

  const getArtistName = (artistId: string) => {
    return data.artists.find(a => a.id === artistId)?.name || 'Unknown Artist';
  };

  const getLinkedPost = (eventId: string) => {
    return data.posts.find(p => p.eventId === eventId);
  };

  const EventCard = ({ event }: { event: Event }) => {
    const isExpanded = expandedEvent === event.id;
    const isFavorite = data.profile.favoriteEventId === event.id;
    const linkedPost = getLinkedPost(event.id);

    return (
      <div className="glass-panel overflow-hidden animate-slide-up">
        <div className="flex items-start gap-4 p-4">
          <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-muted">
            {event.imageUrl ? (
              <img src={event.imageUrl} alt={event.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/20 to-glow-secondary/20">
                <Calendar className="w-8 h-8 text-muted-foreground" />
              </div>
            )}
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-display font-semibold truncate">{event.name}</h3>
                <p className="text-sm text-muted-foreground">
                  {new Date(event.date).toLocaleDateString('en-US', { 
                    weekday: 'short', 
                    month: 'short', 
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </p>
                {event.venue && (
                  <p className="text-sm text-muted-foreground">{event.venue}</p>
                )}
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                  event.type === 'festival' 
                    ? 'bg-glow-secondary/20 text-glow-secondary' 
                    : 'bg-primary/20 text-primary'
                }`}>
                  {event.type}
                </span>
              </div>
            </div>
            
            <div className="flex items-center gap-4 mt-3">
              {event.attended && (
                <span className="flex items-center gap-1 text-xs text-primary">
                  <Check className="w-3 h-3" /> Attended
                </span>
              )}
              {event.wantedToAttend && !event.attended && (
                <span className="flex items-center gap-1 text-xs text-destructive">
                  <Heart className="w-3 h-3" /> Wanted
                </span>
              )}
              {isFavorite && (
                <span className="flex items-center gap-1 text-xs text-yellow-500">
                  <Star className="w-3 h-3 fill-current" /> Favorite
                </span>
              )}
              <span className="text-xs text-muted-foreground">
                {event.artists.length} artist{event.artists.length !== 1 ? 's' : ''}
              </span>
              {linkedPost && (
                <button
                  onClick={(e) => { e.stopPropagation(); onViewPost(linkedPost); }}
                  className="flex items-center gap-1 text-xs text-primary hover:underline"
                >
                  <FileText className="w-3 h-3" /> View Post
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => setExpandedEvent(isExpanded ? null : event.id)}
              className="p-2 rounded-lg hover:bg-muted/50 transition-colors"
            >
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
            <button
              onClick={() => onSetFavorite(event.id)}
              className={`p-2 rounded-lg transition-colors ${isFavorite ? 'text-yellow-500 bg-yellow-500/20' : 'hover:bg-muted/50 text-muted-foreground hover:text-foreground'}`}
            >
              <Star className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
            </button>
            <button
              onClick={() => handleEdit(event)}
              className="p-2 rounded-lg hover:bg-muted/50 transition-colors text-muted-foreground hover:text-foreground"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDeleteEvent(event.id)}
              className="p-2 rounded-lg hover:bg-destructive/20 transition-colors text-muted-foreground hover:text-destructive"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {isExpanded && event.artists.length > 0 && (
          <div className="border-t border-border/50 p-4 space-y-4 animate-fade-in">
            {event.artists.map((performance, idx) => (
              <div key={idx} className="bg-muted/30 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">{getArtistName(performance.artistId)}</span>
                  <div className="flex items-center gap-2">
                    {performance.attended && (
                      <span className="text-xs text-primary flex items-center gap-1">
                        <Check className="w-3 h-3" /> Seen
                      </span>
                    )}
                  </div>
                </div>
                {performance.setlist.length > 0 && (
                  <div className="mt-2">
                    <p className="text-xs text-muted-foreground mb-2">Setlist:</p>
                    <div className="flex flex-wrap gap-2">
                      {performance.setlist.map((song, songIdx) => (
                        <span key={song.id} className="px-2 py-1 bg-muted rounded-lg text-xs">
                          {songIdx + 1}. {song.title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-display font-bold">Events</h2>
        <button
          onClick={() => setShowForm(true)}
          className="glass-button flex items-center gap-2 text-primary"
        >
          <Plus className="w-4 h-4" />
          Add Event
        </button>
      </div>

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in overflow-y-auto">
          <div className="glass-panel-solid p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto animate-scale-in my-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display font-bold">
                {editingEvent ? 'Edit Event' : 'Add New Event'}
              </h2>
              <button onClick={resetForm} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Event Image</label>
                <ImageUpload
                  currentImage={formData.imageUrl}
                  onUpload={(url) => setFormData({ ...formData, imageUrl: url })}
                  aspectRatio="video"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-2">Event Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-glass"
                    placeholder="Concert or Festival name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    className="input-glass"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value as 'concert' | 'festival' })}
                    className="input-glass"
                  >
                    <option value="concert">Concert</option>
                    <option value="festival">Festival</option>
                  </select>
                </div>
                
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-2">Venue</label>
                  <input
                    type="text"
                    value={formData.venue}
                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                    className="input-glass"
                    placeholder="Venue name"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.attended}
                    onChange={(e) => setFormData({ ...formData, attended: e.target.checked })}
                    className="w-4 h-4 rounded border-border bg-input accent-primary"
                  />
                  <span className="text-sm">Attended</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.wantedToAttend}
                    onChange={(e) => setFormData({ ...formData, wantedToAttend: e.target.checked })}
                    className="w-4 h-4 rounded border-border bg-input accent-primary"
                  />
                  <span className="text-sm">Wanted to Attend</span>
                </label>
              </div>

              <div className="border-t border-border/50 pt-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-medium">Artists & Setlists</h3>
                  <button
                    onClick={addArtistToForm}
                    className="text-sm text-primary flex items-center gap-1 hover:underline"
                  >
                    <Plus className="w-3 h-3" /> Add Artist
                  </button>
                </div>

                {formArtists.map((artist, idx) => (
                  <div key={idx} className="bg-muted/30 rounded-xl p-4 mb-4">
                    <div className="flex items-start gap-4 mb-4">
                      <div className="flex-1">
                        <label className="block text-sm font-medium mb-2">Select Artist</label>
                        <select
                          value={artist.artistId}
                          onChange={(e) => updateFormArtist(idx, { artistId: e.target.value })}
                          className="input-glass"
                        >
                          <option value="">Select an artist...</option>
                          {data.artists.map(a => (
                            <option key={a.id} value={a.id}>{a.name}</option>
                          ))}
                        </select>
                      </div>
                      <button
                        onClick={() => removeFormArtist(idx)}
                        className="p-2 text-destructive hover:bg-destructive/20 rounded-lg mt-6"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center gap-4 mb-4">
                      <label className="flex items-center gap-2 cursor-pointer text-sm">
                        <input
                          type="checkbox"
                          checked={artist.attended}
                          onChange={(e) => updateFormArtist(idx, { attended: e.target.checked })}
                          className="w-4 h-4 rounded border-border bg-input accent-primary"
                        />
                        Seen this artist
                      </label>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Setlist</span>
                        <button
                          onClick={() => addSongToArtist(idx)}
                          className="text-xs text-primary hover:underline"
                        >
                          + Add Song
                        </button>
                      </div>
                      <div className="space-y-2">
                        {artist.setlist.map((song, songIdx) => (
                          <div key={song.id} className="flex items-center gap-2">
                            <span className="text-xs text-muted-foreground w-6">{songIdx + 1}.</span>
                            <input
                              type="text"
                              value={song.title}
                              onChange={(e) => updateSong(idx, songIdx, e.target.value)}
                              className="input-glass flex-1 py-2"
                              placeholder="Song title"
                            />
                            <button
                              onClick={() => removeSong(idx, songIdx)}
                              className="p-1 text-muted-foreground hover:text-destructive"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}

                {formArtists.length === 0 && (
                  <p className="text-sm text-muted-foreground text-center py-4">
                    No artists added yet. Add artists to include setlists.
                  </p>
                )}
              </div>

              <button
                onClick={handleSubmit}
                disabled={!formData.name || !formData.date}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                {editingEvent ? 'Save Changes' : 'Create Event'}
              </button>
            </div>
          </div>
        </div>
      )}

      {upcoming.length > 0 && (
        <div>
          <h3 className="text-lg font-display font-semibold mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Upcoming
          </h3>
          <div className="space-y-4">
            {upcoming.map(event => <EventCard key={event.id} event={event} />)}
          </div>
        </div>
      )}

      {past.length > 0 && (
        <div>
          <h3 className="text-lg font-display font-semibold mb-4 flex items-center gap-2">
            <Check className="w-5 h-5 text-muted-foreground" />
            Recently Attended
          </h3>
          <div className="space-y-4">
            {past.map(event => <EventCard key={event.id} event={event} />)}
          </div>
        </div>
      )}

      {data.events.length === 0 && (
        <div className="glass-panel p-12 text-center">
          <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
          <h3 className="font-display font-semibold text-lg mb-2">No Events Yet</h3>
          <p className="text-muted-foreground mb-4">Start tracking your concerts and festivals</p>
          <button
            onClick={() => setShowForm(true)}
            className="glass-button text-primary"
          >
            Add Your First Event
          </button>
        </div>
      )}
    </div>
  );
}
