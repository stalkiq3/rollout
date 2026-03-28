
export interface ArtworkPost {
  id: string;
  imageUrl: string;
  caption?: string;
  // Future: likes, comments, etc.
}

export interface ArtistCooperativeMembership {
  coopId: string;
  coopName: string;
  coopImageUrl?: string; // For displaying co-op logos/images
}

export interface Artist {
  id: string;
  name: string; // Full name
  username?: string; // For @username display
  avatarUrl?: string;
  isOnline?: boolean;
  bio?: string;
  portfolioUrl?: string;
  location?: string;

  // Instagram-like fields
  postsCount?: number; // Kept this, could be artworkPosts.length
  // followersCount removed
  followingCount?: number; // Kept this, could be repurposed or removed later
  artworkPosts?: ArtworkPost[];
  joinedCoops?: ArtistCooperativeMembership[]; // Co-ops the artist is a member of
}

export interface Cooperative {
  id:string;
  name: string;
  description?: string;
  members: Artist[]; // Full artist objects or just IDs/references
  tags?: string[];
  totalMembers: number;
  activeMembers: number;
  imageUrl?: string;
}

export interface ArtistStatusUpdate {
  id: string;
  artistId: string;
  artistName: string;
  text: string;
  timestamp: Date;
}
