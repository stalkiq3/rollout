
import type { Cooperative } from '@/lib/types';

// Sample data - replace with your actual data source logic
const sampleCooperatives: Cooperative[] = [
  {
    id: '1',
    name: 'Digital Dreamers Collective',
    description: 'Exploring the intersection of AI, art, and interactive experiences. Join us for weekly creative jams, showcases, and collaborative projects. We aim to foster a supportive community for digital artists of all levels.',
    members: [
      { id: 'a1', name: 'Alice Wonderland', avatarUrl: 'https://placehold.co/60x60.png?text=AW' },
      { id: 'a2', name: 'Bob The Builder', avatarUrl: 'https://placehold.co/60x60.png?text=BB' },
      { id: 'a3', name: 'Charlie Chaplin', avatarUrl: 'https://placehold.co/60x60.png?text=CC' },
      { id: 'a4', name: 'Diana Prince', avatarUrl: 'https://placehold.co/60x60.png?text=DP' },
      { id: 'a5', name: 'Eve Harrington', avatarUrl: 'https://placehold.co/60x60.png?text=EH' },
      { id: 'a6', name: 'Frank N. Furter', avatarUrl: 'https://placehold.co/60x60.png?text=FF' },
      { id: 'a7', name: 'Grace Hopper', avatarUrl: 'https://placehold.co/60x60.png?text=GH' },
    ],
    tags: ['Digital Art', 'AI', 'Interactive', 'Community', 'Innovation', 'Collaboration', 'Creative Coding'],
    totalMembers: 25,
    activeMembers: 12,
    imageUrl: 'https://placehold.co/1200x400.png',
  },
  {
    id: '2',
    name: 'Urban Canvas Brigade',
    description: 'Street artists uniting to beautify public spaces and organize mural festivals. All skill levels welcome.',
    members: [
      { id: 'b1', name: 'Graffito Gus', avatarUrl: 'https://placehold.co/40x40.png?text=G' },
      { id: 'b2', name: 'Stencil Stella', avatarUrl: 'https://placehold.co/40x40.png?text=S' },
      { id: 'b3', name: 'Mural Max', avatarUrl: 'https://placehold.co/40x40.png?text=M' },
    ],
    tags: ['Street Art', 'Murals', 'Public Art'],
    totalMembers: 42,
    activeMembers: 8,
    imageUrl: 'https://placehold.co/1200x400.png',
  },
  {
    id: '3',
    name: 'Sculptors & Makers United',
    description: 'A cooperative for 3D artists, fabricators, and sculptors. Shared workshop space and group exhibitions.',
    members: [
      { id: 'c1', name: 'Clayton', avatarUrl: 'https://placehold.co/40x40.png?text=C' },
      { id: 'c2', name: 'Weldon', avatarUrl: 'https://placehold.co/40x40.png?text=W' },
      { id: 'c3', name: 'Carver', avatarUrl: 'https://placehold.co/40x40.png?text=C' },
      { id: 'c4', name: 'Forma', avatarUrl: 'https://placehold.co/40x40.png?text=F' },
    ],
    tags: ['Sculpture', 'Fabrication', '3D Art', 'Workshop'],
    totalMembers: 18,
    activeMembers: 5,
    // No imageUrl to test fallback
  },
  {
    id: '4',
    name: 'Indie Film Co-op',
    description: 'Filmmakers, writers, actors, and crew collaborating on short films and web series. Monthly script readings and workshops.',
    members: [
      { id: 'd1', name: 'Director Dave' },
      { id: 'd2', name: 'Writer Wendy', avatarUrl: 'https://placehold.co/40x40.png?text=W' },
      { id: 'd3', name: 'Actor Aaron', avatarUrl: 'https://placehold.co/40x40.png?text=A' },
      { id: 'd4', name: 'Cinematographer Cindy' },
      { id: 'd5', name: 'Editor Eddy' },
      { id: 'd6', name: 'Producer Paul' },
      { id: 'd7', name: 'Sound Sally' },
    ],
    tags: ['Filmmaking', 'Indie Film', 'Short Film', 'Storytelling'],
    totalMembers: 77,
    activeMembers: 23,
    imageUrl: 'https://placehold.co/600x300.png',
  },
];

export async function getCooperatives(): Promise<Cooperative[]> {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 300));
  return sampleCooperatives;
}

export async function getCooperativeDetails(id: string): Promise<Cooperative | null> {
  // Simulate API call
  await new Promise(resolve => setTimeout(resolve, 300));
  return sampleCooperatives.find(coop => coop.id === id) || null;
}

// Simulate adding a new cooperative
export async function createCooperative(data: Omit<Cooperative, 'id' | 'members' | 'totalMembers' | 'activeMembers'> & { tags: {value: string}[] }): Promise<Cooperative> {
  await new Promise(resolve => setTimeout(resolve, 500));
  const newCoop: Cooperative = {
    id: String(Date.now()),
    name: data.name,
    description: data.description,
    imageUrl: data.imageUrl,
    tags: data.tags.map(t => t.value),
    members: [], // Start with no members
    totalMembers: 0,
    activeMembers: 0,
  };
  sampleCooperatives.push(newCoop); // In a real app, this would be an API call
  return newCoop;
}
