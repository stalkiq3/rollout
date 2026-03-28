
"use client";

import React, { useState, useEffect } from 'react';
import { CooperativeCard } from '@/components/CooperativeCard';
import type { Cooperative } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { PlusCircle, Loader2 } from 'lucide-react';
import { getCooperatives } from '@/lib/dummyCoopData'; 

interface CooperativesListSectionProps {
  onNavigateNew: () => void;
  onViewDetails: (id: string) => void;
}

export function CooperativesListSection({ onNavigateNew, onViewDetails }: CooperativesListSectionProps) {
  const [cooperatives, setCooperatives] = useState<Cooperative[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      const data = await getCooperatives();
      setCooperatives(data);
      setIsLoading(false);
    }
    fetchData();
  }, []);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[calc(100vh-20rem)]">
        <Loader2 className="h-12 w-12 animate-spin text-primary" />
        <p className="mt-4 text-muted-foreground">Loading cooperatives...</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 p-1">
        <h1 className="text-2xl md:text-3xl font-headline font-semibold tracking-tight text-foreground">Explore Cooperatives</h1>
        <Button 
          onClick={onNavigateNew} 
          className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-none
                     shadow-[3px_3px_0px_0px_hsl(var(--nav-block-shadow))] 
                     hover:shadow-[5px_5px_0px_0px_hsl(var(--nav-block-shadow))]
                     active:shadow-[1px_1px_0px_0px_hsl(var(--nav-block-shadow))]
                     active:translate-x-[1px] active:translate-y-[1px]
                     transition-all duration-100 border-2 border-primary-foreground/30"
        >
          <PlusCircle className="mr-2 h-5 w-5" />
          Create New Cooperative
        </Button>
      </div>

      {cooperatives.length === 0 ? (
         <div className="text-center py-12 border-2 border-dashed border-neutral-700 p-6">
            <svg className="mx-auto h-12 w-12 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0zM12 8v4m0 4h.01" />
            </svg>
            <h3 className="mt-2 text-lg font-medium text-foreground">No Cooperatives Yet</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Be the first to start a new artistic venture!
            </p>
         </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {cooperatives.map((coop) => (
            <CooperativeCard key={coop.id} cooperative={coop} onViewDetails={() => onViewDetails(coop.id)} />
          ))}
        </div>
      )}
    </div>
  );
}
