
import type { Artist, ArtistStatusUpdate, ArtworkPost, ArtistCooperativeMembership } from './types';

const generateArtworkPosts = (artistId: string, count: number): ArtworkPost[] => {
  return Array.from({ length: count }, (_, i) => ({
    id: `artwork-${artistId}-${i + 1}`,
    imageUrl: `https://placehold.co/300x300.png?text=Art${i + 1}`,
    caption: `Artwork ${i + 1} by ${artistId}`,
  }));
};

const sampleJoinedCoops: ArtistCooperativeMembership[] = [
  { coopId: '1', coopName: 'Digital Dreamers Collective', coopImageUrl: 'https://placehold.co/40x40.png?text=DD' },
  { coopId: '2', coopName: 'Urban Canvas Brigade', coopImageUrl: 'https://placehold.co/40x40.png?text=UC' },
];

// Export sampleArtists so it can be mutated
export const sampleArtists: Artist[] = [
  {
    id: 'artist-1',
    name: 'Pixel Pioneer',
    username: 'pixelpioneer',
    avatarUrl: 'https://placehold.co/150x150.png?text=PP',
    isOnline: true,
    bio: 'Exploring digital frontiers & generative art. Coffee & code. Creating the future, one pixel at a time. Member of Digital Dreamers.',
    portfolioUrl: 'https://example.com/pixelpioneer',
    location: 'San Francisco',
    postsCount: 120,
    // followersCount: 5000, // Removed
    followingCount: 300,
    artworkPosts: generateArtworkPosts('artist-1', 9),
    joinedCoops: [sampleJoinedCoops[0]],
  },
  {
    id: 'artist-2',
    name: 'Canvas Corsair',
    username: 'canvas_corsair',
    avatarUrl: 'https://placehold.co/150x150.png?text=CC',
    isOnline: false,
    bio: 'Traditional painter, lover of seascapes. Chasing the perfect wave on canvas. Seeking beauty in the classics.',
    portfolioUrl: 'https://example.com/canvascorsair',
    location: 'Marin',
    postsCount: 75,
    // followersCount: 2500, // Removed
    followingCount: 150,
    artworkPosts: generateArtworkPosts('artist-2', 6),
    joinedCoops: [sampleJoinedCoops[1]],
  },
  {
    id: 'artist-3',
    name: 'Sketch Savvy',
    username: 'sketchsavvy',
    avatarUrl: 'https://placehold.co/150x150.png?text=SS',
    isOnline: true,
    bio: 'Illustrator & character designer. Whimsical creatures & vibrant stories. Bringing imagination to life.',
    portfolioUrl: 'https://example.com/sketchsavvy',
    location: 'Alameda',
    postsCount: 250,
    // followersCount: 10000, // Removed
    followingCount: 450,
    artworkPosts: generateArtworkPosts('artist-3', 12),
    joinedCoops: [sampleJoinedCoops[0], sampleJoinedCoops[1]],
  },
  {
    id: 'artist-4',
    name: 'Artful Alchemist',
    username: 'artful_alchemist',
    avatarUrl: 'https://placehold.co/150x150.png?text=AA',
    isOnline: true,
    bio: 'Mixed-media artist transforming objects into sculptures. Art is magic. Finding wonder in the mundane.',
    portfolioUrl: 'https://example.com/artfulalchemist',
    location: 'Contra Costa',
    postsCount: 90,
    // followersCount: 800, // Removed
    followingCount: 280,
    artworkPosts: generateArtworkPosts('artist-4', 7),
    joinedCoops: [],
  },
  {
    id: 'artist-5',
    name: 'Brush Bard',
    username: 'brush_bard',
    avatarUrl: 'https://placehold.co/150x150.png?text=BB',
    isOnline: false,
    bio: 'Storyteller with oil paints. Portraiture and historical themes. Capturing souls on canvas.',
    portfolioUrl: 'https://example.com/brushbard',
    location: 'Napa',
    postsCount: 60,
    // followersCount: 1200, // Removed
    followingCount: 180,
    artworkPosts: generateArtworkPosts('artist-5', 5),
    joinedCoops: [sampleJoinedCoops[1]],
  },
  {
    id: 'artist-6',
    name: 'Chroma Champion',
    username: 'chromachampion',
    avatarUrl: 'https://placehold.co/150x150.png?text=CH',
    isOnline: true,
    bio: 'Master of color theory. Abstract pieces that evoke emotion. Living for vibrant palettes.',
    portfolioUrl: 'https://example.com/chromachampion',
    location: 'San Mateo',
    postsCount: 180,
    // followersCount: 3500, // Removed
    followingCount: 320,
    artworkPosts: generateArtworkPosts('artist-6', 11),
    joinedCoops: [sampleJoinedCoops[0]],
  },
  {
    id: 'artist-7',
    name: 'Design Dynamo',
    username: 'designdynamo',
    avatarUrl: 'https://placehold.co/150x150.png?text=DD',
    isOnline: false,
    bio: 'Graphic designer & typographer. Clean, minimalist style. Passionate about visual communication.',
    portfolioUrl: 'https://example.com/designdynamo',
    location: 'Santa Clara',
    postsCount: 50,
    // followersCount: 600, // Removed
    followingCount: 100,
    artworkPosts: generateArtworkPosts('artist-7', 4),
    joinedCoops: [],
  },
];

export async function getArtists(): Promise<Artist[]> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return sampleArtists;
}

export async function getArtistDetails(id: string): Promise<Artist | null> {
  await new Promise(resolve => setTimeout(resolve, 150));
  const artist = sampleArtists.find(artist => artist.id === id);
  return artist || null;
}

export async function getOnlineArtists(): Promise<Artist[]> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return sampleArtists.filter(artist => artist.isOnline);
}

export async function getOfflineArtists(): Promise<Artist[]> {
  await new Promise(resolve => setTimeout(resolve, 200));
  return sampleArtists.filter(artist => !artist.isOnline);
}

export const sampleGlobalArtistStatusUpdates: ArtistStatusUpdate[] = [
  { id: 'gs1', artistId: 'artist-3', artistName: 'Sketch Savvy', text: 'Just finished a new character design! So excited to share it soon. 🐲', timestamp: new Date(Date.now() - 1000 * 60 * 30) },
  { id: 'gs2', artistId: 'artist-1', artistName: 'Pixel Pioneer', text: 'Experimenting with new GLSL shaders for an upcoming interactive piece. The results are mesmerizing!', timestamp: new Date(Date.now() - 1000 * 60 * 90) },
  { id: 'gs3', artistId: 'artist-6', artistName: 'Chroma Champion', text: 'Deep in a color study for my next abstract series. Blues and yellows are speaking to me today.', timestamp: new Date(Date.now() - 1000 * 60 * 150) },
  { id: 'gs4', artistId: 'artist-4', artistName: 'Artful Alchemist', text: 'Working on a new found-object sculpture. It\'s amazing what treasures you can find!', timestamp: new Date(Date.now() - 1000 * 60 * 210) },
];

export async function getGlobalArtistStatusUpdates(): Promise<ArtistStatusUpdate[]> {
  await new Promise(resolve => setTimeout(resolve, 250));
  return [...sampleGlobalArtistStatusUpdates].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
}

// Function to add a new artist to the sampleArtists array
export async function addArtist(
  artistData: Pick<Artist, 'name' | 'bio' | 'portfolioUrl' | 'location'> & { email: string } // email is from form but not directly on Artist type for profile view
): Promise<Artist> {
  await new Promise(resolve => setTimeout(resolve, 100)); // Simulate API delay

  const newArtist: Artist = {
    id: `artist-${Date.now()}`, // Generate a unique ID
    name: artistData.name,
    username: artistData.name.toLowerCase().replace(/\s+/g, '_'), // Use name for username, make it simple
    avatarUrl: `https://placehold.co/150x150.png?text=${artistData.name.substring(0,2).toUpperCase()}`, // Simple placeholder avatar
    isOnline: true, // New artists are online
    bio: artistData.bio,
    portfolioUrl: artistData.portfolioUrl || undefined, // Make sure it's undefined if empty string
    location: artistData.location || 'Unknown', // Default location if not provided
    postsCount: 0, // New artists start with 0 posts
    followingCount: 0, // New artists start with 0 following
    artworkPosts: [], // Initialize with empty artwork
    joinedCoops: [], // Initialize with empty co-ops
  };

  sampleArtists.push(newArtist);
  return newArtist;
}
