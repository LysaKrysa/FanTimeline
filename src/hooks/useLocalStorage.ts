import { useState, useEffect, useCallback } from 'react';
import { AppData } from '@/types';

const STORAGE_KEY = 'concert-tracker-data';

const defaultData: AppData = {
  profile: {
    username: 'Music Lover',
    profilePicture: undefined,
    favoriteArtistId: undefined,
    favoriteEventId: undefined,
  },
  artists: [],
  events: [],
  posts: [],
};

export function useLocalStorage() {
  const [data, setData] = useState<AppData>(defaultData);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setData({ ...defaultData, ...parsed });
      } catch (e) {
        console.error('Failed to parse stored data:', e);
        setData(defaultData);
      }
    }
    setIsLoaded(true);
  }, []);

  const saveData = useCallback((newData: AppData) => {
    setData(newData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
  }, []);

  const updateProfile = useCallback((profile: Partial<AppData['profile']>) => {
    const newData = { ...data, profile: { ...data.profile, ...profile } };
    saveData(newData);
  }, [data, saveData]);

  const addArtist = useCallback((artist: AppData['artists'][0]) => {
    const newData = { ...data, artists: [...data.artists, artist] };
    saveData(newData);
  }, [data, saveData]);

  const updateArtist = useCallback((id: string, updates: Partial<AppData['artists'][0]>) => {
    const newData = {
      ...data,
      artists: data.artists.map(a => a.id === id ? { ...a, ...updates } : a),
    };
    saveData(newData);
  }, [data, saveData]);

  const deleteArtist = useCallback((id: string) => {
    const newData = { ...data, artists: data.artists.filter(a => a.id !== id) };
    saveData(newData);
  }, [data, saveData]);

  const addEvent = useCallback((event: AppData['events'][0]) => {
    const newData = { ...data, events: [...data.events, event] };
    saveData(newData);
  }, [data, saveData]);

  const updateEvent = useCallback((id: string, updates: Partial<AppData['events'][0]>) => {
    const newData = {
      ...data,
      events: data.events.map(e => e.id === id ? { ...e, ...updates } : e),
    };
    saveData(newData);
  }, [data, saveData]);

  const deleteEvent = useCallback((id: string) => {
    const newData = { ...data, events: data.events.filter(e => e.id !== id) };
    saveData(newData);
  }, [data, saveData]);

  const addPost = useCallback((post: AppData['posts'][0]) => {
    const newData = { ...data, posts: [...data.posts, post] };
    saveData(newData);
  }, [data, saveData]);

  const updatePost = useCallback((id: string, updates: Partial<AppData['posts'][0]>) => {
    const newData = {
      ...data,
      posts: data.posts.map(p => p.id === id ? { ...p, ...updates } : p),
    };
    saveData(newData);
  }, [data, saveData]);

  const deletePost = useCallback((id: string) => {
    const newData = { ...data, posts: data.posts.filter(p => p.id !== id) };
    saveData(newData);
  }, [data, saveData]);

  return {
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
  };
}
