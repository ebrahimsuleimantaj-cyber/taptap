import { Track } from './types';

// Using a public domain track for demo purposes since we can't generate real audio files on the fly without a backend that supports audio synthesis.
// This is a placeholder MP3.
export const DEMO_AUDIO_URL = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";

export const MOCK_USER = {
  id: 'u1',
  name: 'Demo User',
  handle: '@demouser',
  avatar: 'https://picsum.photos/seed/user/200/200'
};

export const MOCK_TRACKS: Track[] = [
  {
    id: 't1',
    title: 'Neon Horizon',
    artist: 'SynthWaveAI',
    imageUrl: 'https://picsum.photos/seed/neon/500/500',
    audioUrl: DEMO_AUDIO_URL,
    duration: 215,
    tags: ['Electronic', 'Synthwave', 'Retro', 'Driving'],
    createdAt: '2 hours ago',
    plays: 1250,
    likes: 342,
    description: "A driving beat through a neon-soaked metropolis."
  },
  {
    id: 't2',
    title: 'Ethereal Dreams',
    artist: 'ChillBot',
    imageUrl: 'https://picsum.photos/seed/dream/500/500',
    audioUrl: DEMO_AUDIO_URL,
    duration: 184,
    tags: ['Ambient', 'Chill', 'Lo-fi', 'Study'],
    createdAt: '5 hours ago',
    plays: 890,
    likes: 156,
    description: "Soft textures for deep focus and relaxation."
  },
  {
    id: 't3',
    title: 'Cyber Punk 2099',
    artist: 'FutureBass',
    imageUrl: 'https://picsum.photos/seed/cyber/500/500',
    audioUrl: DEMO_AUDIO_URL,
    duration: 145,
    tags: ['Bass', 'Cyberpunk', 'Hard', 'Industrial'],
    createdAt: '1 day ago',
    plays: 5600,
    likes: 1200,
    description: "Heavy bass lines meeting industrial glitches."
  },
  {
    id: 't4',
    title: 'Acoustic Morning',
    artist: 'FolkGen',
    imageUrl: 'https://picsum.photos/seed/morning/500/500',
    audioUrl: DEMO_AUDIO_URL,
    duration: 200,
    tags: ['Folk', 'Acoustic', 'Guitar', 'Warm'],
    createdAt: '2 days ago',
    plays: 320,
    likes: 89,
    description: "A gentle start to the day with acoustic strings."
  }
];

export const SUGGESTED_TAGS = [
  'Pop', 'Rock', 'Electronic', 'Jazz', 'Classical', 'Hip Hop', 
  'Ambient', 'Synthwave', 'Techno', 'House', 'Indie', 'Folk',
  'Cinematic', 'Piano', 'Guitar', 'Orchestral', 'Vocals', 'Instrumental'
];
