"use client";

import { useState, useEffect } from 'react';
import type { Location } from '@/lib/types';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import { LocationForm } from '@/components/LocationForm';
import { LocationsTable } from '@/components/LocationsTable';
import { Button } from '@/components/ui/button';
import { PlusCircle, Edit3 } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

export default function LocationsPage() {
  const [locations, setLocations] = useLocalStorage<Location[]>('locations', []);
  const [isMounted, setIsMounted] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [editingLocation, setEditingLocation] = useState<Location | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleAddLocation = (values: { name: string; description: string }) => {
    const newLocation: Location = {
      id: Date.now().toString(), // Simple ID generation
      ...values,
    };
    setLocations([...locations, newLocation]);
    setShowForm(false);
    toast({ title: "Location Added", description: `"${values.name}" has been added.` });
  };

  const handleEditLocation = (values: { name: string; description: string }) => {
    if (!editingLocation) return;
    setLocations(
      locations.map((loc) =>
        loc.id === editingLocation.id ? { ...loc, ...values } : loc
      )
    );
    setEditingLocation(null);
    setShowForm(false);
    toast({ title: "Location Updated", description: `"${values.name}" has been updated.` });
  };

  const handleDeleteLocation = (locationId: string) => {
    const locationToDelete = locations.find(loc => loc.id === locationId);
    setLocations(locations.filter((loc) => loc.id !== locationId));
    if (locationToDelete) {
      toast({ title: "Location Deleted", description: `"${locationToDelete.name}" has been deleted.`, variant: "destructive" });
    }
  };

  const openEditForm = (location: Location) => {
    setEditingLocation(location);
    setShowForm(true);
  };

  const openAddForm = () => {
    setEditingLocation(null);
    setShowForm(true);
  }

  if (!isMounted) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h2 className="text-3xl font-headline font-semibold">Manage Locations</h2>
        </div>
        <Separator />
        <div className="animate-pulse rounded-md bg-muted h-20 w-full"></div>
        <div className="animate-pulse rounded-md bg-muted h-64 w-full"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h2 className="text-3xl font-headline font-semibold tracking-tight">Manage Your Locations</h2>
        <Dialog open={showForm} onOpenChange={(isOpen) => {
          setShowForm(isOpen);
          if (!isOpen) setEditingLocation(null); // Reset editing state when dialog closes
        }}>
          <DialogTrigger asChild>
            <Button onClick={openAddForm} className="bg-primary hover:bg-primary/90">
              <PlusCircle className="mr-2 h-5 w-5" />
              Add New Location
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px] md:max-w-lg">
            <DialogHeader>
               {/* Title is handled by LocationForm */}
            </DialogHeader>
            <LocationForm
              onSubmit={editingLocation ? handleEditLocation : handleAddLocation}
              initialData={editingLocation}
              onCancel={() => {
                setShowForm(false);
                setEditingLocation(null);
              }}
              submitButtonText={editingLocation ? 'Save Changes' : 'Add Location'}
            />
          </DialogContent>
        </Dialog>
      </div>
      
      <Separator />

      <LocationsTable
        locations={locations}
        onEdit={openEditForm}
        onDelete={handleDeleteLocation}
      />
    </div>
  );
}
