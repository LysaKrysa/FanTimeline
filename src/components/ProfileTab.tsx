import { useState } from 'react';
import { Camera, Edit2, Heart, Star, Calendar, X, Music, FileText } from 'lucide-react';
import { AppData, Post } from '@/types';
import { ImageUpload } from './ImageUpload';

interface ProfileTabProps {
  data: AppData;
  onUpdateProfile: (profile: Partial<AppData['profile']>) => void;
  onViewPost: (post: Post) => void;
}

export function ProfileTab({ data, onUpdateProfile, onViewPost }: ProfileTabProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editUsername, setEditUsername] = useState(data.profile.username);
  const [editPicture, setEditPicture] = useState(data.profile.profilePicture || '');

  const favoriteArtist = data.artists.find(a => a.id === data.profile.favoriteArtistId);
  const favoriteEvent = data.events.find(e => e.id === data.profile.favoriteEventId);
  
  const recentlyAttended = data.events
    .filter(e => e.attended && new Date(e.date) < new Date())
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 6);

  const userPosts = data.posts.slice(0, 4);

  const handleSave = () => {
    onUpdateProfile({
      username: editUsername,
      profilePicture: editPicture || undefined,
    });
    setIsEditing(false);
  };

  const openEditModal = () => {
    setEditUsername(data.profile.username);
    setEditPicture(data.profile.profilePicture || '');
    setIsEditing(true);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="glass-panel p-8 text-center">
        <div className="relative inline-block mb-4">
          <div className="w-28 h-28 rounded-full overflow-hidden border-4 border-primary/30 glow-border">
            {data.profile.profilePicture ? (
              <img 
                src={data.profile.profilePicture} 
                alt="Profile" 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-primary/30 to-glow-secondary/30 flex items-center justify-center">
                <span className="text-4xl font-display font-bold text-foreground">
                  {data.profile.username.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>
          <button 
            onClick={openEditModal}
            className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
          >
            <Camera className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center justify-center gap-2 mb-2">
          <h1 className="text-2xl font-display font-bold">{data.profile.username}</h1>
          <button
            onClick={openEditModal}
            className="p-1.5 rounded-lg hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
          >
            <Edit2 className="w-4 h-4" />
          </button>
        </div>
        <p className="text-muted-foreground">Personal Concert Tracker</p>
      </div>

      {isEditing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
          <div className="glass-panel-solid p-6 w-full max-w-md animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-display font-bold">Edit Profile</h2>
              <button onClick={() => setIsEditing(false)} className="text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Username</label>
                <input
                  type="text"
                  value={editUsername}
                  onChange={(e) => setEditUsername(e.target.value)}
                  className="input-glass"
                  placeholder="Your username"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Profile Picture</label>
                <ImageUpload
                  currentImage={editPicture}
                  onUpload={(url) => setEditPicture(url)}
                  aspectRatio="square"
                />
              </div>
              
              <button
                onClick={handleSave}
                className="w-full py-3 rounded-xl bg-primary text-primary-foreground font-medium hover:opacity-90 transition-opacity"
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-panel p-6">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-primary" />
            <h3 className="font-display font-semibold">Favorite Artist</h3>
          </div>
          {favoriteArtist ? (
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-muted">
                {favoriteArtist.imageUrl ? (
                  <img src={favoriteArtist.imageUrl} alt={favoriteArtist.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <Music className="w-8 h-8" />
                  </div>
                )}
              </div>
              <span className="font-medium">{favoriteArtist.name}</span>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">No favorite artist set</p>
          )}
        </div>

        <div className="glass-panel p-6">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-destructive" />
            <h3 className="font-display font-semibold">Favorite Event</h3>
          </div>
          {favoriteEvent ? (
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl overflow-hidden bg-muted">
                {favoriteEvent.imageUrl ? (
                  <img src={favoriteEvent.imageUrl} alt={favoriteEvent.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <Calendar className="w-8 h-8" />
                  </div>
                )}
              </div>
              <div>
                <span className="font-medium block">{favoriteEvent.name}</span>
                <span className="text-sm text-muted-foreground">
                  {new Date(favoriteEvent.date).toLocaleDateString()}
                </span>
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">No favorite event set</p>
          )}
        </div>
      </div>

      <div className="glass-panel p-6">
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="font-display font-semibold text-lg">Recently Attended</h3>
        </div>
        
        {recentlyAttended.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {recentlyAttended.map((event) => (
              <div key={event.id} className="group relative overflow-hidden rounded-xl aspect-square bg-muted">
                {event.imageUrl ? (
                  <img src={event.imageUrl} alt={event.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-secondary">
                    <Calendar className="w-12 h-12 text-muted-foreground" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex flex-col justify-end p-3">
                  <span className="font-medium text-sm truncate">{event.name}</span>
                  <span className="text-xs text-muted-foreground">
                    {new Date(event.date).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground text-center py-8">No events attended yet</p>
        )}
      </div>

      {userPosts.length > 0 && (
        <div className="glass-panel p-6">
          <div className="flex items-center gap-2 mb-6">
            <Edit2 className="w-5 h-5 text-primary" />
            <h3 className="font-display font-semibold text-lg">Your Posts</h3>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            {userPosts.map((post) => (
              <button
                key={post.id}
                onClick={() => onViewPost(post)}
                className="text-left group relative overflow-hidden rounded-xl aspect-video bg-muted"
              >
                {post.mainMedia ? (
                  <img src={post.mainMedia.url} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-muted to-secondary">
                    <FileText className="w-12 h-12 text-muted-foreground" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex flex-col justify-end p-4">
                  <span className="font-medium truncate">{post.title}</span>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
