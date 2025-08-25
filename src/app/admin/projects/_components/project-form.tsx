
'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { Project } from '@/lib/data';
import { createProject, updateProject } from '@/lib/store/projects.client';
import { Trash2, UploadCloud, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Switch } from '@/components/ui/switch';
import Image from 'next/image';
import { useRef, useState } from 'react';

const projectSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  slug: z.string().min(1, 'Slug is required.').regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens.'),
  role: z.string().min(1, 'Role is required.'),
  summary: z.string().min(1, 'Summary is required.'),
  description: z.string().min(1, 'Description is required.'),
  imageUrl: z.string().optional(),
  imageFile: z.instanceof(File).optional(),
  tags: z.array(z.object({ value: z.string().min(1, 'Tag cannot be empty.') })),
  year: z.coerce.number().min(1900, 'Year must be after 1900.').max(new Date().getFullYear() + 1, 'Year cannot be in the future.'),
  featured: z.boolean(),
});

type ProjectFormValues = z.infer<typeof projectSchema>;

interface ProjectFormProps {
  project?: Project;
}

export function ProjectForm({ project }: ProjectFormProps) {
  const { toast } = useToast();
  const router = useRouter();
  const isEditing = !!project;
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [imagePreview, setImagePreview] = useState<string | null>(project?.imageUrl || null);

  const defaultValues = isEditing ? {
      ...project,
      tags: project.tags.map(tag => ({ value: tag })),
  } : {
      title: '',
      slug: '',
      role: '',
      summary: '',
      description: '',
      imageUrl: '',
      tags: [{ value: '' }],
      year: new Date().getFullYear(),
      featured: false,
  };

  const form = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues
  });
  
  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: "tags"
  });


  const onSubmit = async (data: ProjectFormValues) => {
    setIsSubmitting(true);
    try {
        const projectData = {
            ...data,
            tags: data.tags.map(t => t.value),
        };

        if(isEditing && project?.slug) {
            await updateProject(project.slug, projectData);
            toast({
                title: "Project Updated",
                description: `The project "${data.title}" has been saved.`
            });
        } else {
            await createProject(projectData as any); // Cast needed due to imageFile property
             toast({
                title: "Project Created",
                description: `The project "${data.title}" has been created.`
            });
        }
        router.push('/admin/projects');
        router.refresh(); // To reflect changes in the project list
    } catch(error) {
        console.error(error);
        toast({
            title: "An error occurred",
            description: "Could not save the project. Please try again.",
            variant: "destructive"
        });
    } finally {
        setIsSubmitting(false);
    }
  };
  
  const handleImageUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('imageFile', file, { shouldValidate: true });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center justify-between">
            <h2 className="text-3xl font-headline font-bold">{isEditing ? `Edit "${project?.title}"` : 'New Project'}</h2>
            <div className="flex gap-2">
                <Button variant="outline" type="button" onClick={() => router.push('/admin/projects')} disabled={isSubmitting}>Cancel</Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {isSubmitting ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Project' : 'Create Project')}
                </Button>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-8">
                <Card>
                  <CardHeader>
                    <CardTitle>Project Details</CardTitle>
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
                           <FormDescription>Use Markdown for formatting.</FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Project Tags</CardTitle>
                        <CardDescription>Add tags to categorize your project.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {fields.map((field, index) => (
                            <FormField
                                control={form.control}
                                key={field.id}
                                name={`tags.${index}.value`}
                                render={({ field }) => (
                                <FormItem>
                                    <FormLabel className={index !== 0 ? "sr-only" : ""}>
                                        Tag {index + 1}
                                    </FormLabel>
                                    <div className="flex items-center gap-2">
                                        <FormControl>
                                            <Input {...field} />
                                        </FormControl>
                                        <Button type="button" variant="ghost" size="icon" onClick={() => remove(index)} disabled={fields.length <= 1}>
                                            <Trash2 className="h-4 w-4" />
                                        </Button>
                                    </div>
                                    <FormMessage />
                                </FormItem>
                                )}
                            />
                        ))}
                        <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => append({ value: "" })}
                        >
                            Add Tag
                        </Button>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-1 space-y-8">
                 <Card>
                    <CardHeader>
                        <CardTitle>Project Metadata</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <FormField
                            control={form.control}
                            name="slug"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Slug</FormLabel>
                                <FormControl>
                                    <Input placeholder="unique-project-slug" {...field} disabled={isEditing} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                         />
                         <FormField
                            control={form.control}
                            name="role"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Your Role</FormLabel>
                                <FormControl>
                                    <Input placeholder="e.g. Product Designer" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                         />
                         <FormField
                            control={form.control}
                            name="year"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>Year</FormLabel>
                                <FormControl>
                                    <Input type="number" placeholder="2023" {...field} />
                                </FormControl>
                                <FormMessage />
                                </FormItem>
                            )}
                         />
                        <FormField
                            control={form.control}
                            name="featured"
                            render={({ field }) => (
                                <FormItem className="flex flex-row items-center justify-between rounded-lg border p-3 shadow-sm">
                                <div className="space-y-0.5">
                                    <FormLabel>Featured Project</FormLabel>
                                    <FormDescription>
                                        Mark this project to feature it on the homepage.
                                    </FormDescription>
                                </div>
                                <FormControl>
                                    <Switch
                                        checked={field.value}
                                        onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                                </FormItem>
                            )}
                        />
                    </CardContent>
                 </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Main Image</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <FormField
                            control={form.control}
                            name="imageUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <div className='flex flex-col items-center justify-center space-y-4'>
                                            <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                                            {imagePreview ? (
                                                <div className='relative w-full aspect-video rounded-md overflow-hidden border'>
                                                    <Image src={imagePreview} alt="Project preview" fill className='object-cover' />
                                                </div>
                                            ) : (
                                                <div className='w-full aspect-video rounded-md border-2 border-dashed flex items-center justify-center'>
                                                    <p className='text-muted-foreground'>No image provided</p>
                                                </div>
                                            )}
                                            <Button type="button" variant="outline" onClick={handleImageUploadClick} className='w-full' disabled={isSubmitting}>
                                                <UploadCloud className="mr-2" />
                                                {imagePreview ? 'Change Image' : 'Upload Image'}
                                            </Button>
                                        </div>
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                 </Card>
            </div>
        </div>
      </form>
    </Form>
  );
}
