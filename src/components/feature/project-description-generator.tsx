'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';

const formSchema = z.object({
  projectTitle: z.string().min(2, { message: 'Title must be at least 2 characters.' }),
  projectCategory: z.string().min(2, { message: 'Category must be at least 2 characters.' }),
  projectRole: z.string().min(2, { message: 'Role must be at least 2 characters.' }),
  keywords: z.string().min(3, { message: 'Keywords must be at least 3 characters.' }),
});

type ProjectDescriptionGeneratorProps = {
  onGenerate: (data: z.infer<typeof formSchema>) => Promise<void>;
  isGenerating: boolean;
};

export function ProjectDescriptionGenerator({ onGenerate, isGenerating }: ProjectDescriptionGeneratorProps) {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      projectTitle: '',
      projectCategory: '',
      projectRole: '',
      keywords: '',
    },
  });

  return (
    <Card className="bg-accent/50 border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          <CardTitle className="font-headline text-primary">AI Content Assist</CardTitle>
        </div>
        <CardDescription>
          Provide some basic details, and we'll generate a draft for your project description and summary.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onGenerate)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="projectTitle"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Title</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Redesign for a Fintech App" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="projectCategory"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Product, Brand, Visual Art" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="projectRole"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Role</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., Lead UI/UX Designer" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="keywords"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Keywords</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g., branding, mobile, illustration" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" disabled={isGenerating}>
              {isGenerating ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-4 w-4" />
                  Generate Description
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
