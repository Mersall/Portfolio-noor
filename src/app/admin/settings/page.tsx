
'use client'

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState, useCallback, useRef } from 'react';
import { cn } from '@/lib/utils';
import { Check, Loader2, AlertCircle, UploadCloud } from 'lucide-react';
import { getSettingsClient, saveSettings, SiteSettings } from '@/lib/store/settings';
import { Alert, AlertTitle, AlertDescription as AlertDescriptionComponent } from '@/components/ui/alert';
import Image from 'next/image';

const settingsSchema = z.object({
  siteTitle: z.string().min(1, 'Site title is required.'),
  heroHeadline: z.string().min(1, 'Headline is required.'),
  aboutMeText: z.string().min(1, 'About Me text is required.'),
  linkedinUrl: z.string().url().or(z.literal('')),
  instagramUrl: z.string().url().or(z.literal('')),
  behanceUrl: z.string().url().or(z.literal('')),
  email: z.string().email().or(z.literal('')),
  
  aboutMeImageUrl: z.string().nullable().optional(),
  aboutMeImageFile: z.instanceof(File).optional(),
  resumeUrl: z.string().nullable().optional(),
  resumeFile: z.instanceof(File).optional(),

  colorPrimary: z.string(),
  colorBackground: z.string(),
  colorAccent: z.string(),
  
  // New fields
  artistName: z.string().min(1, 'Artist name is required.'),
  contactPageTitle: z.string().min(1, 'Contact page title is required.'),
  contactPageText: z.string().min(1, 'Contact page text is required.'),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

type Palette = {
    name: string;
    background: string;
    primary: string;
    accent: string;
}

const palettes: Palette[] = [
    { name: 'Midnight', background: 'hsl(0, 0%, 7%)', primary: 'hsl(0, 0%, 98%)', accent: 'hsl(0, 0%, 15%)'},
    { name: 'Paper', background: 'hsl(0, 0%, 100%)', primary: 'hsl(0, 0%, 9%)', accent: 'hsl(0, 0%, 96%)'},
    { name: 'Slate', background: 'hsl(222, 47%, 11%)', primary: 'hsl(210, 40%, 98%)', accent: 'hsl(217, 33%, 17%)' },
    { name: 'Latte', background: 'hsl(38, 79%, 96%)', primary: 'hsl(24, 20%, 23%)', accent: 'hsl(38, 24%, 90%)' },
]

const getHslFromCss = (variable: string) => {
    if (typeof window === 'undefined') return 'hsl(0, 0%, 0%)';
    const style = getComputedStyle(document.documentElement);
    const value = style.getPropertyValue(variable).trim();
    if (!value) return 'hsl(0, 0%, 0%)';
    const [h, s, l] = value.split(' ').map(v => v.replace('%',''));
    return `hsl(${h}, ${s}%, ${l}%)`
}

const setHslToCss = (variable: string, hslString: string) => {
    if (typeof window === 'undefined') return;
    const match = hslString.match(/hsl\((\d+(?:\.\d+)?|\d+),\s*([\d.]+)%,\s*([\d.]+)%\)/);
    if(match) {
        const [, h, s, l] = match;
        document.documentElement.style.setProperty(variable, `${h} ${s}% ${l}%`);
    }
}


export default function SettingsPage() {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [resumeFileName, setResumeFileName] = useState<string | null>(null);

    const imageInputRef = useRef<HTMLInputElement>(null);
    const resumeInputRef = useRef<HTMLInputElement>(null);

    const form = useForm<SettingsFormValues>({
        resolver: zodResolver(settingsSchema),
    });

    // Log form errors
    useEffect(() => {
        if (Object.keys(form.formState.errors).length > 0) {
            console.log('Form validation errors:', form.formState.errors);
        }
    }, [form.formState.errors]);

    const loadSettings = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            let settings = await getSettingsClient();
            if (!settings) {
                settings = {
                    siteTitle: "James Finch * Digital Product Design",
                    heroHeadline: "Welcome, I design and code digital experiences with craft and care. Selected works below",
                    aboutMeText: "Hello! I'm an artist and designer with a passion for creating intuitive, beautiful, and functional user experiences...",
                    linkedinUrl: 'https://linkedin.com',
                    instagramUrl: '',
                    behanceUrl: '',
                    email: 'hello@artfolio.com',
                    aboutMeImageUrl: '',
                    resumeUrl: '',
                    colorPrimary: getHslFromCss('--primary'),
                    colorBackground: getHslFromCss('--background'),
                    colorAccent: getHslFromCss('--accent'),
                    artistName: 'Noor',
                    contactPageTitle: "Let's Connect",
                    contactPageText: "Have a project in mind, a question, or just want to say hello? I'd love to hear from you. Fill out the form or reach out via email or social media.",
               };
            }
            // Convert null to empty string for form
            const formSettings = {
                ...settings,
                aboutMeImageUrl: settings.aboutMeImageUrl || '',
                resumeUrl: settings.resumeUrl || ''
            };
            form.reset(formSettings);
            if (settings.aboutMeImageUrl) {
                setImagePreview(settings.aboutMeImageUrl);
            }
            if (settings.resumeUrl) {
                setResumeFileName("Current Resume");
            }
        } catch (err: any) {
            console.error("Failed to load settings", err);
            setError(err.message || "Could not load settings.");
        } finally {
            setLoading(false);
        }
    }, [form]);

    useEffect(() => {
        loadSettings();
    }, [loadSettings]);


  const onSubmit = async (data: SettingsFormValues) => {
    console.log('Settings form submitted:', data);
    setIsSubmitting(true);
    try {
        await saveSettings(data);
        setHslToCss('--primary', data.colorPrimary);
        setHslToCss('--background', data.colorBackground);
        setHslToCss('--accent', data.colorAccent);

        toast({
            title: "Settings Saved",
            description: "Your site-wide settings have been updated."
        });
        
        // Optimistically update the previews after saving
        if (data.resumeFile) {
           setResumeFileName(data.resumeFile.name);
        }

        form.reset(data, { keepValues: true }); // reset dirty state but keep values
        if (data.aboutMeImageUrl) setImagePreview(data.aboutMeImageUrl);


    } catch (error: any) {
        console.error("Failed to save settings", error);
        toast({ 
            title: "Error", 
            description: error.message || "Could not save settings.", 
            variant: "destructive" 
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  const handlePaletteSelect = (palette: Palette) => {
      form.setValue('colorPrimary', palette.primary, { shouldDirty: true });
      form.setValue('colorBackground', palette.background, { shouldDirty: true });
      form.setValue('colorAccent', palette.accent, { shouldDirty: true });
  }
  
  const handleImageFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('aboutMeImageFile', file, { shouldValidate: true, shouldDirty: true });
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
   const handleResumeFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      form.setValue('resumeFile', file, { shouldValidate: true, shouldDirty: true });
      setResumeFileName(file.name);
    }
  };

  const currentBackground = form.watch('colorBackground');

  if (loading) {
      return (
        <div className="flex items-center justify-center min-h-[50vh]">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="ml-2">Loading settings...</p>
        </div>
      );
  }

   if (error) {
        return (
            <Alert variant="destructive" className="my-4">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error Loading Settings</AlertTitle>
                <AlertDescriptionComponent>
                    {error}
                     <p className='mt-2'>This usually means you need to create a Firestore database in the Firebase console for your project. Once created, you can retry.</p>
                    <Button onClick={loadSettings} className="mt-4">Retry</Button>
                </AlertDescriptionComponent>
            </Alert>
        );
    }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center justify-between">
            <h2 className="text-3xl font-headline font-bold">Site Settings</h2>
            <Button 
                type="submit" 
                disabled={isSubmitting}
                onClick={() => console.log('Button clicked, isDirty:', form.formState.isDirty, 'isSubmitting:', isSubmitting)}
            >
                {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isSubmitting ? 'Saving...' : 'Save Changes'}
            </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Page Content</CardTitle>
                        <CardDescription>Update the text content across your portfolio.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="siteTitle"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Site Title</FormLabel>
                                    <FormControl>
                                        <Input {...field} placeholder="Your Name * Your Role" />
                                    </FormControl>
                                    <FormDescription>This appears in the browser tab and site header</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="heroHeadline"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Hero Headline</FormLabel>
                                    <FormControl>
                                        <Textarea className="min-h-[100px]" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="aboutMeText"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>About Me Page Text</FormLabel>
                                    <FormControl>
                                        <Textarea className="min-h-[250px]" {...field} />
                                    </FormControl>
                                    <FormDescription>Use Markdown for formatting.</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="artistName"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Artist Name</FormLabel>
                                    <FormControl>
                                        <Input {...field} placeholder="Your Name" />
                                    </FormControl>
                                    <FormDescription>Displayed in the admin sidebar</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="contactPageTitle"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Contact Page Title</FormLabel>
                                    <FormControl>
                                        <Input {...field} placeholder="Let's Connect" />
                                    </FormControl>
                                    <FormDescription>Main heading on the contact page</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="contactPageText"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Contact Page Text</FormLabel>
                                    <FormControl>
                                        <Textarea className="min-h-[120px]" {...field} />
                                    </FormControl>
                                    <FormDescription>Introductory text on the contact page</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>
                <Card>
                    <CardHeader>
                        <CardTitle>Links</CardTitle>
                        <CardDescription>Update social and contact links.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <FormField
                            control={form.control}
                            name="linkedinUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>LinkedIn URL</FormLabel>
                                    <FormControl>
                                        <Input {...field} placeholder="https://linkedin.com/in/..." />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="instagramUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Instagram URL</FormLabel>
                                    <FormControl>
                                        <Input {...field} placeholder="https://instagram.com/..." />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="behanceUrl"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Behance URL</FormLabel>
                                    <FormControl>
                                        <Input {...field} placeholder="https://behance.net/..." />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                         <FormField
                            control={form.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Contact Email</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Media Assets</CardTitle>
                        <CardDescription>Upload your portrait and resume.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <FormItem>
                            <FormLabel>About Me Image</FormLabel>
                             <FormControl>
                                <div className='flex flex-col items-center justify-center space-y-4'>
                                    <input type="file" accept="image/*" ref={imageInputRef} onChange={handleImageFileChange} className="hidden" />
                                    {imagePreview ? (
                                        <div className='relative w-full aspect-video rounded-md overflow-hidden border'>
                                            <Image src={imagePreview} alt="Project preview" fill className='object-cover' data-ai-hint="artist portrait" />
                                        </div>
                                    ) : (
                                        <div className='w-full aspect-video rounded-md border-2 border-dashed flex items-center justify-center'>
                                            <p className='text-muted-foreground'>No image provided</p>
                                        </div>
                                    )}
                                    <Button type="button" variant="outline" onClick={() => imageInputRef.current?.click()} className='w-full' disabled={isSubmitting}>
                                        <UploadCloud className="mr-2" />
                                        {imagePreview ? 'Change Image' : 'Upload Image'}
                                    </Button>
                                </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                         <FormItem>
                            <FormLabel>Resume (PDF)</FormLabel>
                             <FormControl>
                                 <div className="flex flex-col gap-2">
                                    <input type="file" accept=".pdf" ref={resumeInputRef} onChange={handleResumeFileChange} className="hidden" />
                                    <Button type="button" variant="outline" onClick={() => resumeInputRef.current?.click()} className='w-full' disabled={isSubmitting}>
                                        <UploadCloud className="mr-2" />
                                        {resumeFileName ? 'Change Resume' : 'Upload Resume'}
                                    </Button>
                                    {resumeFileName && <p className="text-sm text-muted-foreground text-center">Current: {resumeFileName}</p>}
                                 </div>
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    </CardContent>
                 </Card>
            </div>
             <div className="lg:col-span-1 space-y-8">
                <Card>
                    <CardHeader>
                        <CardTitle>Visual Theme</CardTitle>
                        <CardDescription>Select a color palette for your site.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            {palettes.map((palette) => (
                                <div key={palette.name} onClick={() => handlePaletteSelect(palette)} className="cursor-pointer">
                                    <div className={cn(
                                        "rounded-md border-2 p-2 transition-all",
                                        currentBackground === palette.background ? "border-primary" : "border-transparent hover:border-primary/50"
                                    )}>
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-medium">{palette.name}</span>
                                            {currentBackground === palette.background && <Check className="h-5 w-5 text-primary" />}
                                        </div>
                                        <div className="mt-2 flex space-x-1 h-12 rounded-md overflow-hidden">
                                            <div className="w-1/2 h-full" style={{ backgroundColor: palette.background }}></div>
                                            <div className="w-1/4 h-full" style={{ backgroundColor: palette.primary }}></div>
                                            <div className="w-1/4 h-full" style={{ backgroundColor: palette.accent }}></div>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </form>
    </Form>
  );
}
