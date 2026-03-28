
import { Menu, Paintbrush } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface AppHeaderProps {
  onMenuButtonClick?: () => void;
}

export function AppHeader({ onMenuButtonClick }: AppHeaderProps) {
  return (
    <header
      className="h-16 md:h-20 bg-[hsl(var(--top-bar-bg))]
                 border-b-4 border-t-2 border-[hsl(var(--top-bar-border))]
                 shadow-[0_6px_0_0_hsl(var(--nav-block-shadow)),_0_8px_10px_rgba(0,0,0,0.4)]
                 flex items-center justify-between px-4 relative z-10" // Added justify-between
    >
      <Paintbrush className="h-7 w-7 md:h-8 md:w-8 text-primary" />
      {onMenuButtonClick && (
        <Button
          variant="ghost"
          size="icon"
          onClick={onMenuButtonClick}
          className="md:hidden text-[hsl(var(--primary-foreground))] hover:bg-primary/20" // Visible only on mobile
          aria-label="Open navigation menu"
        >
          <Menu className="h-6 w-6" />
        </Button>
      )}
    </header>
  );
}
