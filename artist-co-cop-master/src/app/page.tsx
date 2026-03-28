
"use client";

import React, { useState, useCallback } from 'react';
import { AppHeader } from '@/components/AppHeader';
import { ArtistSignUpSection } from '@/components/sections/ArtistSignUpSection';
import { ArtistsSection } from '@/components/sections/ArtistsSection';
import { CooperativesListSection } from '@/components/sections/CooperativesListSection';
import { NewCooperativeSection } from '@/components/sections/NewCooperativeSection';
import { CooperativeDetailSection } from '@/components/sections/CooperativeDetailSection';
import { ArtistProfileSection } from '@/components/sections/ArtistProfileSection';
import type { Cooperative } from '@/lib/types';
import { Home, Users, Library, Settings, UserCircle } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";

type View = 'home' | 'artists' | 'cooperativesList' | 'newCooperative' | 'cooperativeDetail' | 'profile' | 'settings' | 'artistProfile';

const RightNav: React.FC<{ navigateTo: (view: View, id?: string) => void; currentView: View }> = ({ navigateTo, currentView }) => {
  const navItems = [
    { label: 'Home', view: 'home' as View, icon: Home },
    { label: 'Artists', view: 'artists' as View, icon: Users },
    { label: 'Co-ops', view: 'cooperativesList' as View, icon: Library },
    { label: 'Profile', view: 'profile' as View, icon: UserCircle },
    { label: 'Settings', view: 'settings' as View, icon: Settings },
  ];

  return (
    <div className="flex flex-col justify-center space-y-3 p-3 bg-[hsl(var(--left-panel-bg))] h-full overflow-y-auto">
      {navItems.map((item) => (
        <button
          key={item.label}
          onClick={() => navigateTo(item.view)}
          aria-pressed={currentView === item.view}
          className={`
            w-full p-3 text-sm font-semibold text-center rounded-md
            bg-[hsl(var(--nav-block-bg))] text-[hsl(var(--nav-block-text))]
            border border-[hsl(var(--nav-block-border))]
            hover:bg-[hsl(var(--nav-block-bg),0.8)]
            focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] focus:ring-offset-2 focus:ring-offset-[hsl(var(--left-panel-bg))]
            transition-colors duration-150 ease-in-out flex items-center justify-center gap-2
            h-12 md:h-14 /* Consistent height */
            ${currentView === item.view ? 'ring-2 ring-[hsl(var(--primary))] bg-[hsl(var(--accent))] text-[hsl(var(--accent-foreground))]' : ''}
          `}
        >
          <item.icon className="h-5 w-5" />
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
};


export default function SinglePageApp() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedCooperativeId, setSelectedCooperativeId] = useState<string | null>(null);
  const [selectedArtistId, setSelectedArtistId] = useState<string | null>(null);
  const [currentArtistId, setCurrentArtistId] = useState<string | null>(null); // For the logged-in/signed-up artist
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigateTo = useCallback((view: View, id?: string) => {
    setCurrentView(view);
    if (view === 'cooperativeDetail' && id) {
      setSelectedCooperativeId(id);
      setSelectedArtistId(null);
    } else if (view === 'artistProfile' && id) {
      setSelectedArtistId(id);
      setSelectedCooperativeId(null);
    } else if (view === 'profile') {
      // When navigating to 'profile', we don't use an external ID.
      // renderContent will use currentArtistId if available.
      setSelectedCooperativeId(null);
      setSelectedArtistId(null);
    }
     else {
      setSelectedCooperativeId(null);
      setSelectedArtistId(null);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
  }, []);

  const navigateToAndCloseMobileMenu = useCallback((view: View, id?: string) => {
    navigateTo(view, id);
    setIsMobileMenuOpen(false);
  }, [navigateTo]);

  const handleCooperativeCreated = (newCoop: Cooperative) => {
    navigateTo('cooperativeDetail', newCoop.id);
  };

  const handleArtistSignedUp = (artistId: string) => {
    setCurrentArtistId(artistId);
    // Optional: navigate to their profile immediately after sign up
    // navigateTo('profile');
  };

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const renderContent = () => {
    switch (currentView) {
      case 'home':
        return <ArtistSignUpSection
                  navigateTo={navigateToAndCloseMobileMenu as (view: 'artistProfile', id: string) => void}
                  onArtistSignedUp={handleArtistSignedUp}
                />;
      case 'artists':
        return <ArtistsSection navigateTo={navigateToAndCloseMobileMenu} />;
      case 'cooperativesList':
        return <CooperativesListSection
                  onNavigateNew={() => navigateToAndCloseMobileMenu('newCooperative')}
                  onViewDetails={(id) => navigateToAndCloseMobileMenu('cooperativeDetail', id)}
                />;
      case 'newCooperative':
        return <NewCooperativeSection
                  onBack={() => navigateToAndCloseMobileMenu('cooperativesList')}
                  onCooperativeCreated={(newCoop) => {
                     handleCooperativeCreated(newCoop);
                     setIsMobileMenuOpen(false);
                  }}
                />;
      case 'cooperativeDetail':
        if (selectedCooperativeId) {
          return <CooperativeDetailSection
                    cooperativeId={selectedCooperativeId}
                    onBack={() => navigateToAndCloseMobileMenu('cooperativesList')}
                    navigateTo={navigateToAndCloseMobileMenu}
                  />;
        }
        navigateToAndCloseMobileMenu('cooperativesList');
        return null;
      case 'artistProfile': // This is for viewing ANY artist's profile via ID
        if (selectedArtistId) {
          return <ArtistProfileSection
                    artistId={selectedArtistId}
                    onBack={() => navigateToAndCloseMobileMenu('artists')}
                  />;
        }
        navigateToAndCloseMobileMenu('artists');
        return null;
      case 'profile': // This is for the signed-up user's own profile
        if (currentArtistId) {
          return <ArtistProfileSection
                    artistId={currentArtistId}
                    onBack={() => navigateToAndCloseMobileMenu('home')} // Go back to home/feed from own profile
                  />;
        }
        // Fallback if no currentArtistId (no one signed up yet)
        return (
            <div className="text-center p-10">
                <UserCircle className="mx-auto h-16 w-16 text-primary" />
                <h1 className="text-2xl mt-4">Your Profile</h1>
                <p className="mt-2 text-muted-foreground">Please sign up to create and view your profile.</p>
                <button
                onClick={() => navigateToAndCloseMobileMenu('home')}
                className="mt-4 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
                >
                Go to Sign Up
                </button>
            </div>
        );
      case 'settings':
        return <div className="text-center p-10"><Settings className="mx-auto h-16 w-16 text-primary" /><h1 className="text-2xl mt-4">Settings Page (Under Construction)</h1></div>;
      default:
        return <ArtistSignUpSection
                  navigateTo={navigateToAndCloseMobileMenu as (view: 'artistProfile', id: string) => void}
                  onArtistSignedUp={handleArtistSignedUp}
                />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <AppHeader onMenuButtonClick={handleMobileMenuToggle} />

      <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
        <SheetContent side="right" className="w-[180px] p-0 bg-[hsl(var(--left-panel-bg))] border-l-2 border-neutral-900">
          <SheetHeader>
            <SheetTitle className="sr-only">Main Navigation Menu</SheetTitle>
          </SheetHeader>
          <RightNav navigateTo={navigateToAndCloseMobileMenu} currentView={currentView} />
        </SheetContent>
      </Sheet>

      <div className="flex flex-1 mt-[-1px] overflow-hidden relative">
        <aside className="hidden md:flex flex-col w-[20%] max-w-xs p-3 bg-[hsl(var(--left-panel-bg))] shadow-md border-r-2 border-neutral-900">
        </aside>

        <main className={`flex-1 p-4 md:p-6 lg:p-8 overflow-y-auto bg-card shadow-inner-lg ${
          currentView === 'home' || (currentView === 'profile' && !currentArtistId) ? 'flex flex-col items-center justify-center' : ''
        }`}>
          {renderContent()}
        </main>

        <nav className="hidden md:flex flex-col w-[180px] bg-[hsl(var(--left-panel-bg))] shadow-md border-l-2 border-neutral-900">
          <RightNav navigateTo={navigateTo} currentView={currentView} />
        </nav>
      </div>

      <footer className="h-10 bg-[hsl(var(--floor-bg))] border-t-2 border-neutral-900" style={{
        backgroundImage: `radial-gradient(hsl(var(--floor-dot-color)) 0.5px, transparent 1px)`,
        backgroundSize: '8px 8px'
      }}>
      </footer>
    </div>
  );
}

    
