export interface User {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  isPro?: boolean;
  followers?: number;
  following?: number;
}

export interface Track {
  id: string;
  title: string;
  artist: string; // or User
  description?: string;
  imageUrl: string;
  audioUrl: string; // URL to the MP3/WAV
  duration: number; // in seconds
  tags: string[];
  lyrics?: string;
  createdAt: string;
  plays: number;
  likes: number;
  isGenerating?: boolean;
  model?: 'v1' | 'v1.5' | 'v2-pro';
}

export interface GenerationParams {
  prompt: string;
  lyricsType: 'instrumental' | 'auto' | 'custom';
  customLyrics?: string;
  styleTags: string[];
  duration?: '30s' | '60s' | '120s';
  model?: string;
}

export type PageView = 'home' | 'create' | 'library' | 'profile' | 'settings' | 'landing';

export interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  progress: number; // 0-100
  isExpanded: boolean;
}