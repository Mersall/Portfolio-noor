'use client';

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ProjectDescriptionGenerator } from '@/components/feature/project-description-generator';
import { handleGenerateDescription } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { type GenerateProjectDescriptionInput } from '@/ai/flows/generate-project-description';

const projectSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  summary: z.string(),
  description: z.string(),
});

export default function NewProjectPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof projectSchema>>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: '',
      summary: '',
      description: '',
    },
  });

  const handleAiGenerate = async (data: GenerateProjectDescriptionInput) => {
    setIsGenerating(true);
    const result = await handleGenerateDescription(data);
    setIsGenerating(false);

    if (result.success && result.data) {
      form.setValue('title', data.projectTitle, { shouldValidate: true });
      form.setValue('summary', result.data.projectSummary, { shouldValidate: true });
      form.setValue('description', result.data.projectDescription, { shouldValidate: true });
      toast({
        title: 'Content Generated!',
        description: 'Your project description and summary have been populated.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: result.error || 'An unknown error occurred.',
      });
    }
  };

  const onSubmit = (data: z.infer<typeof projectSchema>) => {
    console.log(data);
    toast({
        title: "Project Saved (Draft)",
        description: "Your project has been saved as a draft."
    })
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center justify-between">
            <h2 className="text-3xl font-headline font-bold">New Project</h2>
            <div className="flex gap-2">
                <Button variant="outline" type="submit">Save as Draft</Button>
                <Button type="submit">Publish Project</Button>
            </div>
        </div>

        <ProjectDescriptionGenerator onGenerate={handleAiGenerate} isGenerating={isGenerating} />

        <Card>
          <CardHeader>
            <CardTitle>Project Details</CardTitle>
            <CardDescription>
                This information will be displayed on your portfolio. You can edit the AI-generated content below.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="title"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Title</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter the project title" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="summary"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Project Summary</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="A short, catchy summary of the project."
                      {...field}
                    />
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
                  <FormLabel>Project Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="A detailed description of the project, your process, and the outcome."
                      className="min-h-[200px]"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
      </form>
    </Form>
  );
}
