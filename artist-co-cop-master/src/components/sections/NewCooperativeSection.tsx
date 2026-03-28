
"use client"; 

import React from 'react';
import { Button } from '@/components/ui/button';
import { ChevronLeft, PlusCircle, Trash2, Image as ImageIcon, Info, Tag } from 'lucide-react'; // Ensured Tag is imported
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useForm, Controller, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useToast } from '@/hooks/use-toast';
import { createCooperative } from '@/lib/dummyCoopData'; 
import type { Cooperative } from '@/lib/types';

const cooperativeFormSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters").max(100, "Name must be 100 characters or less"),
  description: z.string().min(10, "Description must be at least 10 characters").max(1000, "Description must be 1000 characters or less"),
  imageUrl: z.string().url("Must be a valid URL").optional().or(z.literal('')),
  tags: z.array(z.object({ value: z.string().min(1, "Tag cannot be empty") })).min(1, "At least one tag is required"),
});

type CooperativeFormValues = z.infer<typeof cooperativeFormSchema>;

interface NewCooperativeSectionProps {
  onBack: () => void;
  onCooperativeCreated: (newCoop: Cooperative) => void;
}

export function NewCooperativeSection({ onBack, onCooperativeCreated }: NewCooperativeSectionProps) {
  const {
    control,
    handleSubmit,
    register,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CooperativeFormValues>({
    resolver: zodResolver(cooperativeFormSchema),
    defaultValues: {
      name: '',
      description: '',
      imageUrl: '',
      tags: [{ value: '' }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "tags",
  });

  const { toast } = useToast();

  const onSubmit = async (data: CooperativeFormValues) => {
    try {
      const newCoop = await createCooperative(data);
      toast({
        title: "Cooperative Created!",
        description: `"${newCoop.name}" has been successfully created.`,
      });
      reset(); 
      onCooperativeCreated(newCoop); 
    } catch (error) {
      console.error("Failed to create cooperative:", error);
      toast({
        title: "Error",
        description: "Failed to create cooperative. Please try again.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">
       <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" onClick={onBack}>
          <ChevronLeft className="h-5 w-5" />
          <span className="sr-only">Back to Cooperatives</span>
        </Button>
        <h1 className="text-3xl font-headline font-semibold tracking-tight">Create New Cooperative</h1>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle>Cooperative Details</CardTitle>
            <CardDescription>Fill in the information below to start your new cooperative.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-1"><Info className="h-4 w-4 text-muted-foreground"/>Cooperative Name</Label>
              <Input id="name" {...register("name")} placeholder="e.g., Sunset Painters Guild" />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="description" className="flex items-center gap-1"><Info className="h-4 w-4 text-muted-foreground"/>Description</Label>
              <Textarea
                id="description"
                {...register("description")}
                placeholder="Tell us about your cooperative, its mission, and what kind of artists you're looking for."
                className="min-h-[120px]"
              />
              {errors.description && <p className="text-sm text-destructive">{errors.description.message}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="imageUrl" className="flex items-center gap-1"><ImageIcon className="h-4 w-4 text-muted-foreground"/>Cover Image URL (Optional)</Label>
              <Input id="imageUrl" {...register("imageUrl")} placeholder="https://example.com/your-coop-image.png" />
              {errors.imageUrl && <p className="text-sm text-destructive">{errors.imageUrl.message}</p>}
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="tags-section" className="flex items-center gap-1"><Tag className="h-4 w-4 text-muted-foreground"/>Tags / Keywords</Label>
              <CardDescription>Add tags that describe your cooperative (e.g., Painting, Digital Art, Sculpture).</CardDescription>
              {fields.map((field, index) => (
                <div key={field.id} className="flex items-center gap-2">
                  <Input
                    {...register(`tags.${index}.value` as const)}
                    placeholder={`Tag ${index + 1}`}
                    aria-label={`Tag ${index + 1}`}
                  />
                  {fields.length > 1 && (
                    <Button type="button" variant="outline" size="icon" onClick={() => remove(index)}>
                      <Trash2 className="h-4 w-4" />
                       <span className="sr-only">Remove Tag</span>
                    </Button>
                  )}
                </div>
              ))}
              {errors.tags && !errors.tags.root?.message && errors.tags.length > 0 && fields.map((field, index) => errors.tags?.[index]?.value && <p key={field.id + "error"} className="text-sm text-destructive">{errors.tags[index]?.value?.message}</p>)}
              {errors.tags?.root && <p className="text-sm text-destructive">{errors.tags.root.message}</p>}


              <Button
                type="button"
                variant="outline"
                onClick={() => append({ value: "" })}
                className="mt-2"
              >
                <PlusCircle className="mr-2 h-4 w-4" /> Add Tag
              </Button>
            </div>

          </CardContent>
          <CardFooter className="border-t pt-6">
            <Button type="submit" className="w-full sm:w-auto bg-primary hover:bg-primary/90" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Creating...
                </>
              ) : (
                <>
                  <PlusCircle className="mr-2 h-5 w-5" /> Create Cooperative
                </>
              )}
            </Button>
          </CardFooter>
        </Card>
      </form>
    </div>
  );
}

    