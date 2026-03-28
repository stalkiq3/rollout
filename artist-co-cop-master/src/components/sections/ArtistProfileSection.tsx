
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Loader2, UserCircle, Grid, Users, MessageSquare, Settings } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import type { Artist, ArtworkPost } from '@/lib/types';
import { getArtistDetails } from '@/lib/dummyArtistData';
import Image from 'next/image';

interface ArtistProfileSectionProps {
  artistId: string;
  onBack: () => void;
}

const StatItem: React.FC<{ value: number | string; label: string }> = ({ value, label }) => (
  <div className="text-center">
    <p className="text-sm font-semibold text-foreground">{value}</p>
    <p className="text-xs text-muted-foreground">{label}</p>
  </div>
);

const ProfileActionButton: React.FC<React.ButtonHTMLAttributes<HTMLButtonElement> & { children: React.ReactNode }> = ({ children, className, ...props }) => (
  <Button
    variant="outline"
    size="sm"
    className={`
      flex-1 bg-neutral-700 hover:bg-neutral-600 text-neutral-200 border-neutral-600 text-xs
      rounded-md h-7
      ${className}
    `}
    {...props}
  >
    {children}
  </Button>
);


export function ArtistProfileSection({ artistId, onBack }: ArtistProfileSectionProps) {
  const [artist, setArtist] = useState<Artist | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'grid' | 'coops'>('grid'); // Simplified tabs

  useEffect(() => {
    async function fetchData() {
      if (!artistId) {
        setIsLoading(false);
        setArtist(null);
        return;
      }
      setIsLoading(true);
      try {
        const data = await getArtistDetails(artistId);
        setArtist(data);
      } catch (error) {
        console.error("Failed to fetch artist details:", error);
        setArtist(null);
      }
      setIsLoading(false);
    }
    fetchData();
  }, [artistId]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-10rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading artist profile...</p>
      </div>
    );
  }

  if (!artist) {
    return (
      <div className="space-y-6 text-center py-10 border-2 border-dashed border-neutral-700 p-6 bg-neutral-800 rounded-md">
        <UserCircle className="mx-auto h-16 w-16 text-destructive" />
        <h1 className="text-2xl font-headline text-destructive">Artist Not Found</h1>
        <p className="text-muted-foreground">
          The requested artist profile could not be located.
        </p>
        <Button onClick={onBack} variant="outline" className="border-neutral-600 hover:bg-neutral-700">
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Artists
        </Button>
      </div>
    );
  }

  return (
    <div className="w-full max-w-3xl mx-auto flex flex-col bg-neutral-900 text-foreground min-h-[calc(100vh-8rem)]">
      {/* Top Bar */}
      <div className="flex items-center p-3 border-b border-neutral-700 bg-neutral-800 sticky top-0 z-20">
        <Button variant="ghost" size="icon" onClick={onBack} className="text-neutral-300 hover:bg-neutral-700">
          <ChevronLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-md font-semibold ml-3">{artist.username || artist.name}</h1>
        <div className="ml-auto">
           {/* Placeholder for options like settings */}
           <Button variant="ghost" size="icon" className="text-neutral-300 hover:bg-neutral-700">
             <Settings className="h-5 w-5" />
           </Button>
        </div>
      </div>

      {/* Profile Header */}
      <div className="p-4">
        <div className="flex items-center gap-4 md:gap-6">
          <Avatar className="h-20 w-20 md:h-24 md:w-24 border-2 border-neutral-700">
            <AvatarImage src={artist.avatarUrl} alt={artist.name} data-ai-hint="artist portrait"/>
            <AvatarFallback className="text-3xl bg-neutral-700 text-neutral-400">
              {artist.name?.[0]?.toUpperCase()}
            </AvatarFallback>
          </Avatar>
          <div className="flex-1 grid grid-cols-2 gap-2"> {/* Changed from grid-cols-3 to grid-cols-2 */}
            <StatItem value={artist.artworkPosts?.length || 0} label="Artworks" />
            <StatItem value={artist.joinedCoops?.length || 0} label="Co-ops" />
          </div>
        </div>

        <div className="mt-3">
          <p className="text-sm font-semibold text-neutral-100">{artist.name}</p>
          {artist.bio && <p className="text-xs text-neutral-300 mt-1 whitespace-pre-line">{artist.bio}</p>}
          {artist.portfolioUrl && (
            <a
              href={artist.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline mt-1 block"
            >
              {artist.portfolioUrl.replace(/^https?:\/\//, '')}
            </a>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 mt-4">
          <ProfileActionButton>Edit Profile</ProfileActionButton>
          <ProfileActionButton>Message</ProfileActionButton>
          {/* <ProfileActionButton>Share Profile</ProfileActionButton> */}
        </div>
      </div>

      {/* Tabs (Simplified for now) */}
      <div className="flex border-t border-b border-neutral-700 sticky top-[61px] z-10 bg-neutral-800">
        <button
          onClick={() => setActiveTab('grid')}
          className={`flex-1 py-2.5 text-sm font-medium flex justify-center items-center gap-1.5 transition-colors
            ${activeTab === 'grid' ? 'text-primary border-b-2 border-primary' : 'text-neutral-400 hover:bg-neutral-700'}`}
        >
          <Grid className="h-4 w-4" /> Artworks
        </button>
        <button
          onClick={() => setActiveTab('coops')}
          className={`flex-1 py-2.5 text-sm font-medium flex justify-center items-center gap-1.5 transition-colors
            ${activeTab === 'coops' ? 'text-primary border-b-2 border-primary' : 'text-neutral-400 hover:bg-neutral-700'}`}
        >
          <Users className="h-4 w-4" /> Co-ops
        </button>
      </div>

      {/* Content Area */}
      <div className="flex-grow overflow-y-auto p-0.5">
        {activeTab === 'grid' && (
          artist.artworkPosts && artist.artworkPosts.length > 0 ? (
            <div className="grid grid-cols-3 gap-0.5">
              {artist.artworkPosts.map((post) => (
                <div key={post.id} className="aspect-square relative bg-neutral-700 hover:opacity-80 transition-opacity cursor-pointer">
                  <Image
                    src={post.imageUrl}
                    alt={post.caption || 'Artwork'}
                    layout="fill"
                    objectFit="cover"
                    data-ai-hint="artist work piece"
                  />
                  {/* Future: onClick to open modal with post details */}
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-neutral-400">
              <Grid className="mx-auto h-12 w-12 mb-2" />
              <p className="text-sm">No artworks posted yet.</p>
            </div>
          )
        )}
        {activeTab === 'coops' && (
           artist.joinedCoops && artist.joinedCoops.length > 0 ? (
            <div className="p-2 space-y-2">
              {artist.joinedCoops.map((coop) => (
                <div key={coop.coopId} className="flex items-center gap-3 p-2 bg-neutral-800 border border-neutral-700 rounded-md hover:bg-neutral-700/50 transition-colors cursor-pointer">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={coop.coopImageUrl || `https://placehold.co/40x40.png?text=${coop.coopName[0]}`} alt={coop.coopName} data-ai-hint="cooperative logo"/>
                    <AvatarFallback>{coop.coopName[0]}</AvatarFallback>
                  </Avatar>
                  <p className="text-sm font-medium text-neutral-200">{coop.coopName}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-10 text-neutral-400">
              <Users className="mx-auto h-12 w-12 mb-2" />
              <p className="text-sm">Not a member of any co-ops yet.</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}
