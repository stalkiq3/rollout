"use client";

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
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Search, Loader2 } from 'lucide-react';

const formSchema = z.object({
  itemDescription: z.string().min(5, {
    message: 'Please describe the item in at least 5 characters.',
  }),
});

type ItemSearchFormValues = z.infer<typeof formSchema>;

interface ItemSearchFormProps {
  onSubmit: (values: ItemSearchFormValues) => void;
  isLoading: boolean;
}

export function ItemSearchForm({ onSubmit, isLoading }: ItemSearchFormProps) {
  const form = useForm<ItemSearchFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      itemDescription: '',
    },
  });

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Find Your Stuff</CardTitle>
        <CardDescription>Describe the item you're looking for, and we'll help you find it.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="itemDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel htmlFor="itemDescription" className="text-base">What are you looking for?</FormLabel>
                  <FormControl>
                    <Textarea
                      id="itemDescription"
                      placeholder="e.g., My red coffee mug with a cat print, the small Phillips screwdriver, keys to the shed..."
                      className="resize-y min-h-[100px] text-base"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-accent-foreground text-base py-3 px-6">
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Searching...
                </>
              ) : (
                <>
                  <Search className="mr-2 h-5 w-5" />
                  Search
                </>
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
