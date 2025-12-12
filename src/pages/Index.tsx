import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { ProfileTab } from '@/components/ProfileTab';
import { EventsTab } from '@/components/EventsTab';
import { ArtistsTab } from '@/components/ArtistsTab';
import { StatsTab } from '@/components/StatsTab';
import { PostsTab } from '@/components/PostsTab';
import { PostViewer } from '@/components/PostViewer';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { TabType, Post } from '@/types';

const Index = () => {
  const [activeTab, setActiveTab] = useState<TabType>('profile');
  const [viewingPost, setViewingPost] = useState<Post | null>(null);
  
  const {
    data,
    isLoaded,
    updateProfile,
    addArtist,
    updateArtist,
    deleteArtist,
    addEvent,
    updateEvent,
    deleteEvent,
    addPost,
    updatePost,
    deletePost,
  } = useLocalStorage();

  const handleSetFavoriteArtist = (artistId: string) => {
    updateProfile({
      favoriteArtistId: data.profile.favoriteArtistId === artistId ? undefined : artistId,
    });
  };

  const handleSetFavoriteEvent = (eventId: string) => {
    updateProfile({
      favoriteEventId: data.profile.favoriteEventId === eventId ? undefined : eventId,
    });
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="animate-glow-pulse w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-glow-secondary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="pt-24 pb-12 px-4 max-w-6xl mx-auto">
        {activeTab === 'profile' && (
          <ProfileTab
            data={data}
            onUpdateProfile={updateProfile}
            onViewPost={setViewingPost}
          />
        )}
        
        {activeTab === 'events' && (
          <EventsTab
            data={data}
            onAddEvent={addEvent}
            onUpdateEvent={updateEvent}
            onDeleteEvent={deleteEvent}
            onSetFavorite={handleSetFavoriteEvent}
            onViewPost={setViewingPost}
          />
        )}
        
        {activeTab === 'artists' && (
          <ArtistsTab
            data={data}
            onAddArtist={addArtist}
            onUpdateArtist={updateArtist}
            onDeleteArtist={deleteArtist}
            onSetFavorite={handleSetFavoriteArtist}
          />
        )}
        
        {activeTab === 'stats' && (
          <StatsTab data={data} />
        )}
        
        {activeTab === 'posts' && (
          <PostsTab
            data={data}
            onAddPost={addPost}
            onUpdatePost={updatePost}
            onDeletePost={deletePost}
            onViewPost={setViewingPost}
          />
        )}
      </main>

      {viewingPost && (
        <PostViewer
          post={viewingPost}
          data={data}
          onClose={() => setViewingPost(null)}
        />
      )}
    </div>
  );
};

export default Index;
