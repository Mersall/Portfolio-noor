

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
import { Trash2, UploadCloud, Loader2, X, Eye } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { Switch } from '@/components/ui/switch';
import Image from 'next/image';
import { useRef, useState, useEffect } from 'react';
import { UploadProgress } from '@/components/upload-progress';
import { ImagePreviewModal } from '@/components/image-preview-modal';
import { ImageDropzone } from '@/components/image-dropzone';

const projectSchema = z.object({
  title: z.string().min(1, 'Title is required.'),
  slug: z.string().min(1, 'Slug is required.').regex(/^[a-z0-9-]+$/, 'Slug can only contain lowercase letters, numbers, and hyphens.'),
  role: z.string().min(1, 'Role is required.'),
  summary: z.string().min(1, 'Summary is required.'),
  description: z.string().min(1, 'Description is required.'),
  
  coverImageUrl: z.string().optional(),
  coverImageFile: z.instanceof(File).optional(),
  
  additionalImageUrls: z.array(z.string()).optional(),
  additionalImageFiles: z.array(z.instanceof(File)).optional(),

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
  const coverFileInputRef = useRef<HTMLInputElement>(null);
  const additionalFileInputRef = useRef<HTMLInputElement>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [coverPreview, setCoverPreview] = useState<string | null>(project?.coverImageUrl || null);
  const [additionalPreviews, setAdditionalPreviews] = useState<string[]>(project?.additionalImageUrls || []);
  const [existingAdditionalImages, setExistingAdditionalImages] = useState<string[]>(project?.additionalImageUrls || []);
  const [uploadProgress, setUploadProgress] = useState<Array<{type: 'cover' | 'additional'; progress: number; fileIndex?: number}>>([]);
  const [previewImage, setPreviewImage] = useState<string | null>(null);


  const defaultValues = isEditing ? {
      ...project,
      tags: project.tags.map(tag => ({ value: tag })),
      additionalImageUrls: project.additionalImageUrls || [],
  } : {
      title: '',
      slug: '',
      role: '',
      summary: '',
      description: '',
      coverImageUrl: '',
      additionalImageUrls: [],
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
            additionalImageUrls: existingAdditionalImages, // Pass existing URLs to be retained
        };

        const handleUploadProgress = (type: 'cover' | 'additional', progress: number, fileIndex?: number) => {
            setUploadProgress(prev => {
                const filtered = prev.filter(p => !(p.type === type && p.fileIndex === fileIndex));
                if (progress < 100) {
                    return [...filtered, { type, progress, fileIndex }];
                }
                return filtered;
            });
        };

        if(isEditing && project?.slug) {
            await updateProject(project.slug, projectData, handleUploadProgress);
            toast({
                title: "Project Updated",
                description: `The project "${data.title}" has been saved.`
            });
        } else {
            await createProject(projectData, handleUploadProgress);
             toast({
                title: "Project Created",
                description: `The project "${data.title}" has been created.`
            });
        }
        setUploadProgress([]); // Clear progress
        router.push('/admin/projects');
        router.refresh(); // To reflect changes in the project list
    } catch(error: any) {
        console.error(error);
        toast({
            title: "An error occurred",
            description: error.message || "Could not save the project. Please try again.",
            variant: "destructive"
        });
    } finally {
        setIsSubmitting(false);
    }
  };
  
  const handleCoverFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please select an image smaller than 10MB.",
          variant: "destructive"
        });
        return;
      }
      
      // Validate file type
      if (!file.type.startsWith('image/')) {
        toast({
          title: "Invalid file type",
          description: "Please select an image file.",
          variant: "destructive"
        });
        return;
      }
      
      form.setValue('coverImageFile', file, { shouldValidate: true });
      const reader = new FileReader();
      reader.onloadend = () => {
        setCoverPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAdditionalFilesChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length > 0) {
        const validFiles: File[] = [];
        const validPreviews: string[] = [];
        
        files.forEach(file => {
            // Validate file size (max 10MB)
            if (file.size > 10 * 1024 * 1024) {
                toast({
                    title: "File too large",
                    description: `${file.name} is larger than 10MB and was skipped.`,
                    variant: "destructive"
                });
                return;
            }
            
            // Validate file type
            if (!file.type.startsWith('image/')) {
                toast({
                    title: "Invalid file type",
                    description: `${file.name} is not an image and was skipped.`,
                    variant: "destructive"
                });
                return;
            }
            
            validFiles.push(file);
            validPreviews.push(URL.createObjectURL(file));
        });
        
        if (validFiles.length > 0) {
            const currentFiles = form.getValues('additionalImageFiles') || [];
            form.setValue('additionalImageFiles', [...currentFiles, ...validFiles], { shouldValidate: true });
            setAdditionalPreviews(prev => [...prev, ...validPreviews]);
        }
    }
  }

  const removeAdditionalImage = (index: number) => {
    const newPreviews = [...additionalPreviews];
    newPreviews.splice(index, 1);
    setAdditionalPreviews(newPreviews);
    
    // Check if it's an existing image (URL) or a new file (blob)
    if (index < existingAdditionalImages.length) {
        const newExisting = [...existingAdditionalImages];
        newExisting.splice(index, 1);
        setExistingAdditionalImages(newExisting);
    } else {
        const newFiles = [...(form.getValues('additionalImageFiles') || [])];
        newFiles.splice(index - existingAdditionalImages.length, 1);
        form.setValue('additionalImageFiles', newFiles);
    }
  };

  useEffect(() => {
    setAdditionalPreviews(project?.additionalImageUrls || []);
    setExistingAdditionalImages(project?.additionalImageUrls || []);
}, [project]);

  // Cleanup blob URLs on unmount
  useEffect(() => {
    return () => {
      additionalPreviews.forEach(preview => {
        if (preview.startsWith('blob:')) {
          URL.revokeObjectURL(preview);
        }
      });
    };
  }, []);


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
                        <CardTitle>Cover Image</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className='flex flex-col items-center justify-center space-y-4'>
                            <input type="file" accept="image/*" ref={coverFileInputRef} onChange={handleCoverFileChange} className="hidden" />
                            {coverPreview ? (
                                <div className="space-y-4">
                                    <div className='relative group w-full aspect-video rounded-md overflow-hidden border'>
                                        <Image src={coverPreview} alt="Project cover preview" fill className='object-cover' />
                                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                            <Button
                                                type="button"
                                                variant="secondary"
                                                size="sm"
                                                onClick={() => setPreviewImage(coverPreview)}
                                            >
                                                <Eye className="h-4 w-4 mr-1" />
                                                Preview
                                            </Button>
                                        </div>
                                    </div>
                                    <Button type="button" variant="outline" onClick={() => coverFileInputRef.current?.click()} className='w-full' disabled={isSubmitting}>
                                        <UploadCloud className="mr-2" />
                                        Change Cover Image
                                    </Button>
                                </div>
                            ) : (
                                <ImageDropzone
                                    onDrop={(files) => handleCoverFileChange({ target: { files } } as any)}
                                    disabled={isSubmitting}
                                    className="aspect-video"
                                />
                            )}
                        </div>
                    </CardContent>
                 </Card>
                  <Card>
                    <CardHeader>
                        <CardTitle>Additional Images</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-2">
                            {additionalPreviews.map((src, index) => (
                                <div key={index} className="relative group">
                                    <div className="aspect-square rounded-md overflow-hidden border">
                                        <Image src={src} alt={`Additional image ${index + 1}`} fill className="object-cover" />
                                    </div>
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1">
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => setPreviewImage(src)}
                                        >
                                            <Eye className="h-4 w-4" />
                                        </Button>
                                        <Button
                                            type="button"
                                            variant="destructive"
                                            size="icon"
                                            className="h-8 w-8"
                                            onClick={() => removeAdditionalImage(index)}
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <input type="file" accept="image/*" ref={additionalFileInputRef} onChange={handleAdditionalFilesChange} className="hidden" multiple />
                        <ImageDropzone
                            onDrop={(files) => handleAdditionalFilesChange({ target: { files } } as any)}
                            multiple
                            disabled={isSubmitting}
                        >
                            <div className="flex items-center justify-center gap-2 py-4">
                                <UploadCloud className="h-5 w-5" />
                                <span>Add More Images</span>
                            </div>
                        </ImageDropzone>
                    </CardContent>
                 </Card>
            </div>
        </div>
      </form>
      <UploadProgress uploads={uploadProgress} />
      <ImagePreviewModal 
        isOpen={!!previewImage} 
        onClose={() => setPreviewImage(null)} 
        imageSrc={previewImage || ''} 
        imageAlt="Project image preview"
      />
    </Form>
  );
}
