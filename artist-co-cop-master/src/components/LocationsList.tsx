"use client";

import type { RankedLocation } from '@/lib/types';
import { LocationCard } from './LocationCard';
import { AnimatePresence, motion } from 'framer-motion';

interface LocationsListProps {
  locations: RankedLocation[];
  isLoading: boolean;
  searched: boolean;
}

export function LocationsList({ locations, isLoading, searched }: LocationsListProps) {
  if (isLoading) {
    return (
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-card p-6 rounded-lg shadow-md animate-pulse">
            <div className="h-6 bg-muted rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-muted rounded w-1/2 mb-4"></div>
            <div className="h-3 bg-muted rounded w-full mb-3"></div>
            <div className="h-4 bg-muted rounded w-5/6"></div>
          </div>
        ))}
      </div>
    );
  }

  if (!searched) {
    return null; // Don't show anything if no search has been performed yet
  }
  
  if (locations.length === 0 && searched) {
    return (
      <div className="mt-8 text-center text-muted-foreground py-10 border border-dashed rounded-lg">
        <p className="text-xl">No locations matched your search.</p>
        <p>Try a different description or add more locations in the "Manage Locations" section.</p>
      </div>
    );
  }
  
  // Sort locations by likelihood descending
  const sortedLocations = [...locations].sort((a, b) => b.likelihood - a.likelihood);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-headline font-semibold mb-6">Possible Locations</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {sortedLocations.map((location, index) => (
            <motion.div
              key={location.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <LocationCard location={location} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
