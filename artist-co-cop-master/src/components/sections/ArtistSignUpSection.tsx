
"use client";

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { UserPlus, Palette, Send, MessageSquare } from 'lucide-react';
import type { ArtistStatusUpdate, Artist } from '@/lib/types'; // Import Artist type
import { getGlobalArtistStatusUpdates, addArtist } from '@/lib/dummyArtistData'; // Import addArtist

const artistSignUpSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100, "Name must be 100 characters or less"),
  email: z.string().email("Invalid email address"),
  portfolioUrl: z.string().url("Must be a valid URL (e.g., https://example.com)").optional().or(z.literal('')),
  bio: z.string().min(10, "Bio must be at least 10 characters").max(500, "Bio must be 500 characters or less"),
});

type ArtistSignUpFormValues = z.infer<typeof artistSignUpSchema>;

type ViewMode = 'signUp' | 'postStatus';

interface ArtistSignUpSectionProps {
  navigateTo: (view: 'artistProfile', id: string) => void;
  onArtistSignedUp: (artistId: string) => void;
}

export function ArtistSignUpSection({ navigateTo, onArtistSignedUp }: ArtistSignUpSectionProps) {
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState<ViewMode>('signUp');
  const [signedUpArtist, setSignedUpArtist] = useState<Artist | null>(null); // Store full Artist object
  const [globalStatuses, setGlobalStatuses] = useState<ArtistStatusUpdate[]>([]);
  const [currentStatusInput, setCurrentStatusInput] = useState<string>('');
  const [isPostingStatus, setIsPostingStatus] = useState(false);
  const [isLoadingGlobalStatuses, setIsLoadingGlobalStatuses] = useState(false);

  const {
    register,
    handleSubmit: handleSignUpSubmit,
    formState: { errors: signUpErrors, isSubmitting: isSigningUp },
    reset: resetSignUpForm,
  } = useForm<ArtistSignUpFormValues>({
    resolver: zodResolver(artistSignUpSchema),
    defaultValues: {
      name: '',
      email: '',
      portfolioUrl: '',
      bio: '',
    },
  });

  useEffect(() => {
    if (viewMode === 'postStatus') {
      const fetchStatuses = async () => {
        setIsLoadingGlobalStatuses(true);
        try {
          const fetchedStatuses = await getGlobalArtistStatusUpdates();
          setGlobalStatuses(fetchedStatuses);
        } catch (error) {
          console.error("Failed to fetch global statuses:", error);
          toast({ title: "Error", description: "Could not load global artist updates.", variant: "destructive"});
        }
        setIsLoadingGlobalStatuses(false);
      };
      fetchStatuses();
    }
  }, [viewMode, toast]);

  const onSignUp = async (data: ArtistSignUpFormValues) => {
    // Simulate API call
    try {
      const newArtist = await addArtist(data); // Call addArtist to create and store the new artist
      
      toast({
        title: "Sign Up Successful!",
        description: `Welcome, ${newArtist.name}! Your artist profile is being created.`,
      });
      setSignedUpArtist(newArtist); // Store the full new artist object
      onArtistSignedUp(newArtist.id); // Notify parent about the new artist ID
      setViewMode('postStatus');
      // resetSignUpForm(); // Form will be hidden
    } catch (error) {
      console.error("Sign up failed:", error);
      toast({
        title: "Sign Up Failed",
        description: "Could not create your profile. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handlePostStatus = async () => {
    if (!currentStatusInput.trim() || !signedUpArtist) return;
    setIsPostingStatus(true);
    await new Promise(resolve => setTimeout(resolve, 500)); 

    const newStatus: ArtistStatusUpdate = {
      id: `status-${Date.now()}`,
      artistId: signedUpArtist.id,
      artistName: signedUpArtist.name, // Use name from the stored artist object
      text: currentStatusInput,
      timestamp: new Date(),
    };
    setGlobalStatuses(prevStatuses => [newStatus, ...prevStatuses]);
    setCurrentStatusInput('');
    setIsPostingStatus(false);
    toast({
      title: "Status Posted!",
    });
  };

  const handleArtistNameClick = (artistId: string) => {
    navigateTo('artistProfile', artistId);
  };

  const buttonStyle = `
    bg-primary hover:bg-primary/90 text-primary-foreground 
    text-xs py-1.5 px-3 rounded-none h-8
    shadow-[3px_3px_0px_0px_var(--nav-block-shadow)] 
    hover:shadow-[5px_5px_0px_0px_var(--nav-block-shadow)]
    active:shadow-[1px_1px_0px_0px_var(--nav-block-shadow)]
    active:translate-x-[1px] active:translate-y-[1px]
    transition-all duration-100 border-2 border-primary-foreground/30
  `;

  if (viewMode === 'signUp') {
    return (
      <div className="flex flex-col items-center justify-center py-4">
        <Card className="w-full max-w-md shadow-[8px_8px_0px_0px_hsl(var(--nav-block-shadow))] bg-neutral-800 border-neutral-700 flex flex-col">
          <CardHeader className="text-center pt-4 pb-2">
            <Palette className="mx-auto h-8 w-8 text-primary mb-1" />
            <CardTitle className="text-lg font-headline text-foreground">Join ArtCoop Connect</CardTitle>
            <CardDescription className="text-muted-foreground text-xs">
              Become a part of our vibrant artist community.
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleSignUpSubmit(onSignUp)} className="flex flex-col flex-1 overflow-hidden">
            <CardContent className="space-y-2 text-foreground flex-1 overflow-y-auto pr-2 text-xs pt-2 pb-2 max-h-64">
              <div className="space-y-1">
                <Label htmlFor="name" className="text-xs">Full Name</Label>
                <Input id="name" {...register("name")} placeholder="e.g., Leonardo da Vinci" className="bg-neutral-700 border-neutral-600 placeholder:text-neutral-500 focus:border-primary text-xs h-8" />
                {signUpErrors.name && <p className="text-xs text-destructive mt-0.5">{signUpErrors.name.message}</p>}
              </div>

              <div className="space-y-1">
                <Label htmlFor="email" className="text-xs">Email Address</Label>
                <Input id="email" type="email" {...register("email")} placeholder="e.g., artist@example.com" className="bg-neutral-700 border-neutral-600 placeholder:text-neutral-500 focus:border-primary text-xs h-8" />
                {signUpErrors.email && <p className="text-xs text-destructive mt-0.5">{signUpErrors.email.message}</p>}
              </div>

              <div className="space-y-1">
                <Label htmlFor="portfolioUrl" className="text-xs">Portfolio URL (Optional)</Label>
                <Input id="portfolioUrl" {...register("portfolioUrl")} placeholder="https://your-art-portfolio.com" className="bg-neutral-700 border-neutral-600 placeholder:text-neutral-500 focus:border-primary text-xs h-8" />
                {signUpErrors.portfolioUrl && <p className="text-xs text-destructive mt-0.5">{signUpErrors.portfolioUrl.message}</p>}
              </div>

              <div className="space-y-1">
                <Label htmlFor="bio" className="text-xs">Brief Bio</Label>
                <Textarea
                  id="bio"
                  {...register("bio")}
                  placeholder="Your art, style, inspirations..."
                  className="min-h-[60px] bg-neutral-700 border-neutral-600 placeholder:text-neutral-500 focus:border-primary text-xs"
                  rows={2}
                />
                {signUpErrors.bio && <p className="text-xs text-destructive mt-0.5">{signUpErrors.bio.message}</p>}
              </div>
            </CardContent>
            <CardFooter className="mt-auto border-t border-neutral-700 pt-2 pb-2">
              <Button
                type="submit"
                className={buttonStyle + " w-full"}
                disabled={isSigningUp}
              >
                {isSigningUp ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Signing Up...
                  </>
                ) : (
                  <>
                    <UserPlus className="mr-1.5 h-3.5 w-3.5" />
                    Create My Artist Profile
                  </>
                )}
              </Button>
            </CardFooter>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center py-4">
      <Card className="w-full max-w-md shadow-[8px_8px_0px_0px_hsl(var(--nav-block-shadow))] bg-neutral-800 border-neutral-700 flex flex-col">
        <CardHeader className="text-center pt-4 pb-3">
          <MessageSquare className="mx-auto h-8 w-8 text-primary mb-1" />
          <CardTitle className="text-lg font-headline text-foreground">
            Welcome, {signedUpArtist?.name || "Artist"}!
          </CardTitle>
          <CardDescription className="text-muted-foreground text-xs">
            Share an update or see what others are posting.
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-3 text-foreground text-xs pt-2 pb-3">
          <div>
            <Label htmlFor="statusUpdate" className="text-xs">Post a new status:</Label>
            <Textarea
              id="statusUpdate"
              value={currentStatusInput}
              onChange={(e) => setCurrentStatusInput(e.target.value)}
              placeholder="What's on your mind or canvas?"
              className="min-h-[70px] bg-neutral-700 border-neutral-600 placeholder:text-neutral-500 focus:border-primary text-xs mt-1"
              rows={3}
            />
          </div>
          <Button 
            onClick={handlePostStatus} 
            disabled={isPostingStatus || !currentStatusInput.trim()}
            className={buttonStyle + " w-full"}
          >
            {isPostingStatus ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-3 w-3" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Posting...
              </>
            ) : (
              <>
                <Send className="mr-1.5 h-3.5 w-3.5" />
                Post Status
              </>
            )}
          </Button>
        </CardContent>

        <div className="border-t border-neutral-700 mx-4 my-2"></div>

        <CardContent className="flex-1 overflow-y-auto space-y-2 pb-3 pt-1 px-4 max-h-60">
          <h3 className="text-sm font-semibold text-foreground mb-2">Community Updates:</h3>
          {isLoadingGlobalStatuses ? (
            <p className="text-xs text-muted-foreground text-center py-3">Loading updates...</p>
          ) : globalStatuses.length === 0 ? (
            <p className="text-xs text-muted-foreground text-center py-3">No community updates yet. Be the first to post!</p>
          ) : (
            <ul className="space-y-2">
              {globalStatuses.map((status) => (
                <li key={status.id} className="text-xs p-2 bg-neutral-700/50 border border-neutral-600 rounded-sm">
                  <p className="text-foreground/90">
                    <button
                      onClick={() => handleArtistNameClick(status.artistId)}
                      className="font-semibold text-primary hover:underline focus:outline-none"
                      aria-label={`View profile of ${status.artistName}`}
                    >
                      {status.artistName}
                    </button>
                    : {status.text}
                  </p>
                  <p className="text-muted-foreground text-[0.65rem] mt-1 text-right">
                    {status.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} - {status.timestamp.toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
