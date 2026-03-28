"use client"; 

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle } from 'lucide-react';

export default function LocationsError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Locations page error:", error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center text-center px-4 py-10 border border-destructive/50 bg-destructive/10 rounded-lg">
      <AlertTriangle className="h-12 w-12 text-destructive mb-4" />
      <h2 className="text-2xl font-headline font-semibold text-destructive mb-2">Error Loading Locations</h2>
      <p className="text-muted-foreground mb-6 max-w-md">
        We couldn't load your locations. Please try refreshing the page.
      </p>
      <Button
        onClick={() => reset()}
        variant="destructive"
        className="bg-destructive hover:bg-destructive/90 text-destructive-foreground"
      >
        Refresh Locations
      </Button>
    </div>
  );
}
