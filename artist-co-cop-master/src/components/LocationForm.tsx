"use client";

import type { Location } from '@/lib/types';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';

const formSchema = z.object({
  name: z.string().min(2, {
    message: 'Location name must be at least 2 characters.',
  }),
  description: z.string().min(5, {
    message: 'Description must be at least 5 characters (e.g., "Old clothes, books").',
  }),
});

type LocationFormValues = z.infer<typeof formSchema>;

interface LocationFormProps {
  onSubmit: (values: LocationFormValues) => void;
  initialData?: Location | null;
  onCancel?: () => void;
  submitButtonText?: string;
}

export function LocationForm({
  onSubmit,
  initialData,
  onCancel,
  submitButtonText = 'Save Location',
}: LocationFormProps) {
  const form = useForm<LocationFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: initialData || {
      name: '',
      description: '',
    },
  });

  const handleSubmit = (values: LocationFormValues) => {
    onSubmit(values);
    if (!initialData) { // Reset form only if it's for adding new, not editing
      form.reset();
    }
  };

  return (
    <Card className="w-full max-w-lg mx-auto shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline">{initialData ? 'Edit Location' : 'Add New Location'}</CardTitle>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <CardContent className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Location Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Garage, Attic, Kitchen Drawer" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description / Context</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe what's usually stored here (e.g., Tools, old documents, seasonal decorations)"
                      className="resize-none"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter className="flex justify-end gap-2 pt-6">
            {onCancel && (
              <Button type="button" variant="outline" onClick={onCancel}>
                Cancel
              </Button>
            )}
            <Button type="submit" className="bg-accent hover:bg-accent/90 text-accent-foreground">
              {submitButtonText}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
