
import type { Cooperative } from '@/lib/types';
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'; // Keep Card parts for structure
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Users, Radio } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

interface CooperativeCardProps {
  cooperative: Cooperative;
  onViewDetails: () => void;
}

export function CooperativeCard({ cooperative, onViewDetails }: CooperativeCardProps) {
  const displayedMembers = cooperative.members.slice(0, 3);

  return (
    <div
      className="w-full bg-neutral-800 p-3 rounded-none shadow-[5px_5px_0px_0px_hsl(var(--nav-block-shadow))] border-2 border-neutral-900
                 hover:shadow-[7px_7px_0px_0px_hsl(var(--nav-block-shadow))] active:shadow-[2px_2px_0px_0px_hsl(var(--nav-block-shadow))]
                 hover:translate-x-[-1px] hover:translate-y-[-1px] active:translate-x-[1px] active:translate-y-[1px]
                 transition-all duration-100 cursor-pointer flex flex-col"
      onClick={onViewDetails}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onViewDetails(); }}
      role="button"
      tabIndex={0}
    >
      <div className="flex flex-col flex-grow h-full bg-card rounded-none overflow-hidden shadow-inner border border-neutral-700">
        {cooperative.imageUrl ? (
          <div className="relative w-full h-40 aspect-video bg-muted">
            <Image
              src={cooperative.imageUrl}
              alt={cooperative.name}
              layout="fill"
              objectFit="cover"
              data-ai-hint="cooperative art project"
            />
          </div>
        ) : (
          <div className="relative w-full h-40 aspect-video bg-muted flex items-center justify-center">
            <Image
              src="https://placehold.co/600x240.png" // Adjusted placeholder aspect ratio
              alt="Placeholder image"
              layout="fill"
              objectFit="cover"
              data-ai-hint="abstract art"
            />
          </div>
        )}
        
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="text-lg font-headline font-semibold mb-1 text-foreground">{cooperative.name}</h3>
          {cooperative.description && (
            <p className="text-xs text-muted-foreground line-clamp-2 h-[2.2em] mb-2">{cooperative.description}</p>
          )}
          
          <div className="flex-grow space-y-2 mb-2">
            {cooperative.tags && cooperative.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {cooperative.tags.slice(0, 2).map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs bg-neutral-700 text-neutral-300 border-neutral-600">{tag}</Badge>
                ))}
              </div>
            )}
            <div className="flex items-center space-x-[-8px] overflow-hidden h-7">
              {displayedMembers.map((member) => (
                <Avatar key={member.id} className="h-7 w-7 border-2 border-card">
                  <AvatarImage src={member.avatarUrl} alt={member.name} />
                  <AvatarFallback className="text-xs">{member.name.substring(0, 1).toUpperCase()}</AvatarFallback>
                </Avatar>
              ))}
              {cooperative.members.length > displayedMembers.length && (
                <Avatar className="h-7 w-7 border-2 border-card bg-muted text-muted-foreground">
                  <AvatarFallback className="text-xs">+{cooperative.members.length - displayedMembers.length}</AvatarFallback>
                </Avatar>
              )}
            </div>
          </div>
          
          <div className="pt-2 text-xs text-muted-foreground flex justify-end items-center gap-2 border-t border-neutral-700 mt-auto">
            <div className="flex items-center gap-1">
              <Users className="h-3 w-3" />
              <span>{cooperative.totalMembers}</span>
            </div>
            <div className="flex items-center gap-1">
              <Radio className="h-3 w-3 text-green-600" />
              <span>{cooperative.activeMembers}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
