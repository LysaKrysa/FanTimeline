export interface Artist {
  id: string;
  name: string;
  imageUrl?: string;
}

export interface SetlistSong {
  id: string;
  title: string;
  order: number;
}

export interface ArtistPerformance {
  artistId: string;
  setlist: SetlistSong[];
  attended: boolean;
  wantedToAttend: boolean;
}

export interface Event {
  id: string;
  name: string;
  date: string;
  type: 'concert' | 'festival';
  venue?: string;
  imageUrl?: string;
  artists: ArtistPerformance[];
  attended: boolean;
  wantedToAttend: boolean;
}

export interface PostMedia {
  id: string;
  type: 'image' | 'video';
  url: string;
}

export interface Post {
  id: string;
  title: string;
  description: string;
  mainMedia?: PostMedia;
  additionalMedia: PostMedia[];
  eventId?: string;
  createdAt: string;
}

export interface UserProfile {
  username: string;
  profilePicture?: string;
  favoriteArtistId?: string;
  favoriteEventId?: string;
}

export interface AppData {
  profile: UserProfile;
  artists: Artist[];
  events: Event[];
  posts: Post[];
}

export type TabType = 'profile' | 'events' | 'artists' | 'stats' | 'posts';
