
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import type { Artist } from '@/lib/types';
import { getArtists } from '@/lib/dummyArtistData';
import { Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

type View = 'home' | 'artists' | 'cooperativesList' | 'newCooperative' | 'cooperativeDetail' | 'profile' | 'settings' | 'artistProfile';

interface ArtistItemProps {
  artist: Artist;
  isSelected: boolean;
  onSelect: () => void;
}

const ArtistItem: React.FC<ArtistItemProps> = ({ artist, isSelected, onSelect }) => {
  return (
    <div
      onClick={onSelect}
      className={`
        flex items-center p-2.5 cursor-pointer
        border-b border-neutral-700/50
        transition-colors duration-150 ease-in-out
        ${isSelected
          ? 'bg-neutral-100 text-neutral-900' // Selected: white background, black text
          : 'bg-neutral-800 hover:bg-neutral-700 text-neutral-100' // Default: dark background, light text
        }
      `}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSelect()}
    >
      <Avatar className="h-7 w-7 mr-3">
        <AvatarImage src={artist.avatarUrl} alt={artist.name} data-ai-hint="artist avatar" />
        <AvatarFallback className={`
          text-xs font-semibold
          ${isSelected ? 'bg-neutral-300 text-neutral-900' : 'bg-neutral-600 text-neutral-100'}
        `}>
          {artist.name.substring(0, 1).toUpperCase()}
        </AvatarFallback>
      </Avatar>
      <span className={`font-medium text-sm ${isSelected ? 'text-neutral-900' : 'text-neutral-100'}`}>
        {artist.name}
      </span>
    </div>
  );
};

interface ArtistsSectionProps {
  navigateTo: (view: View, id?: string) => void;
}

const LOCATIONS_ORDER = ["Alameda", "Contra Costa", "Marin", "Napa", "San Francisco", "San Mateo", "Santa Clara"];

export function ArtistsSection({ navigateTo }: ArtistsSectionProps) {
  const [allArtists, setAllArtists] = useState<Artist[]>([]);
  const [selectedArtistIdForHighlight, setSelectedArtistIdForHighlight] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const fetchedArtists = await getArtists();
        setAllArtists(fetchedArtists);
      } catch (error) {
        console.error("Failed to fetch artists:", error);
      }
      setIsLoading(false);
    }
    fetchData();
  }, []);

  const artistsByLocation = useMemo(() => {
    const grouped: { [key: string]: Artist[] } = {};
    LOCATIONS_ORDER.forEach(loc => grouped[loc] = []); // Initialize all locations to maintain order

    allArtists.forEach(artist => {
      if (artist.location && grouped[artist.location]) {
        grouped[artist.location].push(artist);
      } else if (artist.location) {
        // Handle artists with locations not in LOCATIONS_ORDER if necessary, or ignore
      }
    });
    return grouped;
  }, [allArtists]);

  const handleSelectArtist = (artistId: string) => {
    setSelectedArtistIdForHighlight(artistId); // For visual selection in the list
    navigateTo('artistProfile', artistId); // Navigate to the profile page
  };

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center p-10 bg-neutral-900 min-h-[300px] rounded-md">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-neutral-300">Loading Artists...</p>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm mx-auto bg-[hsl(var(--left-panel-bg))] shadow-2xl rounded-md overflow-hidden border border-neutral-700">
      <div className="p-3 bg-[hsl(var(--top-bar-bg))] border-b border-neutral-700">
        <h1 className="text-lg font-bold text-center text-foreground">
          ARTIST ROSTER
        </h1>
      </div>

      <div className="max-h-[calc(100vh-250px)] overflow-y-auto bg-[hsl(var(--left-panel-bg))]">
        {allArtists.length === 0 ? (
          <div className="p-10 text-center text-muted-foreground">
            No artists found.
          </div>
        ) : (
          LOCATIONS_ORDER.map(locationName => {
            const artistsInLocation = artistsByLocation[locationName];
            if (artistsInLocation && artistsInLocation.length > 0) {
              return (
                <div key={locationName} className="mb-0">
                  <div className="p-2.5 bg-[hsl(var(--nav-block-bg))] text-[hsl(var(--nav-block-text))] text-xs font-semibold tracking-wider uppercase border-b border-t border-neutral-700/70 sticky top-0 z-10">
                    {locationName} ({artistsInLocation.length})
                  </div>
                  {artistsInLocation.map(artist => (
                    <ArtistItem
                      key={artist.id}
                      artist={artist}
                      isSelected={selectedArtistIdForHighlight === artist.id}
                      onSelect={() => handleSelectArtist(artist.id)}
                    />
                  ))}
                </div>
              );
            }
            return null; 
          })
        )}
        {allArtists.length > 0 && LOCATIONS_ORDER.every(loc => !(artistsByLocation[loc] && artistsByLocation[loc].length > 0)) && (
            <div className="p-10 text-center text-muted-foreground">
                No artists found in the specified locations.
            </div>
        )}
      </div>
    </div>
  );
}
