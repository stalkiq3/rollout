
"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Users, Radio, Tag, Edit3, Trash2, Loader2 } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import Image from 'next/image';
import type { Cooperative } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import { getCooperativeDetails } from '@/lib/dummyCoopData';

interface CooperativeDetailSectionProps {
  cooperativeId: string;
  onBack: () => void;
  navigateTo: (view: 'artistProfile' | 'cooperativesList' | 'newCooperative' | 'cooperativeDetail' | 'profile' | 'settings' | 'home' | 'artists', id?: string) => void;
}

export function CooperativeDetailSection({ cooperativeId, onBack, navigateTo }: CooperativeDetailSectionProps) {
  const [cooperative, setCooperative] = useState<Cooperative | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      if (!cooperativeId) {
        setIsLoading(false);
        setCooperative(null);
        return;
      }
      setIsLoading(true);
      const data = await getCooperativeDetails(cooperativeId);
      setCooperative(data);
      setIsLoading(false);
    }
    fetchData();
  }, [cooperativeId]);

  const buttonStyle = `
    bg-neutral-700 hover:bg-neutral-600 text-neutral-100 rounded-none
    shadow-[3px_3px_0px_0px_hsl(var(--nav-block-shadow))] 
    hover:shadow-[5px_5px_0px_0px_hsl(var(--nav-block-shadow))]
    active:shadow-[1px_1px_0px_0px_hsl(var(--nav-block-shadow))]
    active:translate-x-[1px] active:translate-y-[1px]
    transition-all duration-100 border-2 border-neutral-800 hover:border-neutral-900
  `;

  const destructiveButtonStyle = `
    bg-destructive hover:bg-destructive/90 text-destructive-foreground rounded-none
    shadow-[3px_3px_0px_0px_hsl(var(--nav-block-shadow))] 
    hover:shadow-[5px_5px_0px_0px_hsl(var(--nav-block-shadow))]
    active:shadow-[1px_1px_0px_0px_hsl(var(--nav-block-shadow))]
    active:translate-x-[1px] active:translate-y-[1px]
    transition-all duration-100 border-2 border-destructive/70
  `;


  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-20rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading cooperative details...</p>
      </div>
    );
  }

  if (!cooperative) {
    return (
      <div className="space-y-6 text-center py-10 border-2 border-dashed border-neutral-700 p-6">
        <svg className="mx-auto h-16 w-16 text-destructive" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0zM12 18h.01" />
        </svg>
        <h1 className="text-2xl font-headline text-destructive">Cooperative Not Found</h1>
        <p className="text-muted-foreground">
          The requested cooperative could not be located.
        </p>
        <Button onClick={onBack} className={`${buttonStyle} mt-4`}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Cooperatives
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <Button onClick={onBack} className={buttonStyle}>
          <ChevronLeft className="mr-2 h-4 w-4" />
          Back to Cooperatives
        </Button>
        <div className="flex gap-2">
          <Button className={buttonStyle}>
            <Edit3 className="mr-2 h-4 w-4" /> Edit
          </Button>
          <Button className={destructiveButtonStyle}>
            <Trash2 className="mr-2 h-4 w-4" /> Delete
          </Button>
        </div>
      </div>

      <div className="overflow-hidden shadow-[8px_8px_0px_0px_hsl(var(--nav-block-shadow))] bg-neutral-800 border-2 border-neutral-900 p-1.5">
        <div className="bg-card rounded-none p-0 shadow-inner border border-neutral-700">
            {cooperative.imageUrl && (
            <div className="relative w-full h-56 md:h-72 bg-muted border-b-2 border-neutral-700">
                <Image src={cooperative.imageUrl} alt={cooperative.name} layout="fill" objectFit="cover" data-ai-hint="artistic collaboration banner" />
            </div>
            )}
            <div className="p-4 md:p-6 border-b border-neutral-700">
              <h2 className="text-2xl md:text-3xl font-headline text-foreground">{cooperative.name}</h2>
              <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                  <div className="flex items-center gap-1.5">
                  <Users className="h-4 w-4" />
                  <span>{cooperative.totalMembers} Members</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                  <Radio className="h-4 w-4 text-green-500" />
                  <span>{cooperative.activeMembers} Active</span>
                  </div>
              </div>
            </div>
            <div className="p-4 md:p-6 grid md:grid-cols-3 gap-6 md:gap-8">
              <div className="md:col-span-2 space-y-4">
                  <h3 className="text-xl font-semibold text-foreground border-b border-neutral-700 pb-2">About this Cooperative</h3>
                  <p className="text-foreground/90 leading-relaxed text-sm">
                  {cooperative.description || "No description available."}
                  </p>
                  
                  {cooperative.tags && cooperative.tags.length > 0 && (
                  <div className="space-y-2 pt-2">
                      <h4 className="text-md font-semibold flex items-center text-foreground"><Tag className="mr-2 h-5 w-5 text-primary"/>Tags</h4>
                      <div className="flex flex-wrap gap-2">
                      {cooperative.tags.map(tag => (
                          <Badge key={tag} variant="secondary" className="bg-neutral-700 text-neutral-300 border-neutral-600 px-2 py-0.5 text-xs">{tag}</Badge>
                      ))}
                      </div>
                  </div>
                  )}
              </div>
              <div className="space-y-3">
                  <h3 className="text-xl font-semibold text-foreground border-b border-neutral-700 pb-2">Members ({cooperative.members.length})</h3>
                  <div className="space-y-2 max-h-80 overflow-y-auto pr-1">
                  {cooperative.members.map(member => (
                      <button
                        key={member.id}
                        onClick={() => navigateTo('artistProfile', member.id)}
                        className="w-full flex items-center gap-3 p-2 rounded-sm bg-neutral-700/30 border border-neutral-700 hover:border-primary transition-colors text-left hover:bg-neutral-700/50 focus:outline-none focus:ring-1 focus:ring-primary"
                        aria-label={`View profile of ${member.name}`}
                      >
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={member.avatarUrl} alt={member.name} />
                            <AvatarFallback className="text-xs">{member.name.substring(0, 1).toUpperCase()}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-sm text-foreground/90">{member.name}</span>
                      </button>
                  ))}
                  </div>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
}
