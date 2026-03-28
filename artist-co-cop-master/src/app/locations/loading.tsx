import { Loader2 } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function LocationsLoading() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="h-9 bg-muted rounded w-64 animate-pulse"></div>
        <div className="h-10 bg-muted rounded w-48 animate-pulse"></div>
      </div>
      
      <Separator />

      <div className="rounded-md border bg-card shadow-lg p-6 animate-pulse">
        <div className="h-8 bg-muted rounded w-1/3 mb-6"></div>
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="flex justify-between items-center p-4 border-b last:border-b-0">
              <div className="space-y-2">
                <div className="h-5 bg-muted rounded w-32"></div>
                <div className="h-4 bg-muted rounded w-48"></div>
              </div>
              <div className="flex space-x-2">
                <div className="h-9 w-9 bg-muted rounded"></div>
                <div className="h-9 w-9 bg-muted rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
