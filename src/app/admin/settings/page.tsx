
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
import { useEffect, useState, useCallback } from 'react';
import { cn } from '@/lib/utils';
import { Check, Loader2, AlertCircle } from 'lucide-react';
import { getSettings, saveSettings, SiteSettings } from '@/lib/store/settings';
import { Alert, AlertTitle, AlertDescription as AlertDescriptionComponent } from '@/components/ui/alert';

const settingsSchema = z.object({
  heroHeadline: z.string().min(1, 'Headline is required.'),
  aboutMeText: z.string().min(1, 'About Me text is required.'),
  linkedinUrl: z.string().url().or(z.literal('')),
  email: z.string().email().or(z.literal('')),
  
  colorPrimary: z.string().regex(/^hsl\(\d{1,3}, \d{1,3}%, \d{1,3}%\)$/, { message: 'Must be a valid HSL color string' }),
  colorBackground: z.string().regex(/^hsl\((\d{1,3}(?:\.\d+)?|\d+), (\d{1,3}(?:\.\d+)?)%, (\d{1,3}(?:\.\d+)?)%\)$/, { message: 'Must be a valid HSL color string' }),
  colorAccent: z.string().regex(/^hsl\((\d{1,3}(?:\.\d+)?|\d+), (\d{1,3}(?:\.\d+)?)%, (\d{1,3}(?:\.\d+)?)%\)$/, { message: 'Must be a valid HSL color string' }),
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

    const form = useForm<SettingsFormValues>({
        resolver: zodResolver(settingsSchema),
    });

    const loadSettings = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            let settings = await getSettings();
            if (!settings) {
                settings = {
                    heroHeadline: "Welcome, I design and code digital experiences with craft and care. Selected works below ↓",
                    aboutMeText: "Hello! I'm an artist and designer with a passion for creating intuitive, beautiful, and functional user experiences...",
                    linkedinUrl: 'https://linkedin.com',
                    email: 'hello@artfolio.com',
                    colorPrimary: getHslFromCss('--primary'),
                    colorBackground: getHslFromCss('--background'),
                    colorAccent: getHslFromCss('--accent'),
               };
            }
            form.reset(settings);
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
        form.reset(data); // to reset isDirty state
    } catch (error) {
        console.error("Failed to save settings", error);
        toast({ title: "Error", description: "Could not save settings.", variant: "destructive" });
    } finally {
        setIsSubmitting(false);
    }
  };

  const handlePaletteSelect = (palette: Palette) => {
      form.setValue('colorPrimary', palette.primary, { shouldDirty: true });
      form.setValue('colorBackground', palette.background, { shouldDirty: true });
      form.setValue('colorAccent', palette.accent, { shouldDirty: true });
  }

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
            <Button type="submit" disabled={isSubmitting || !form.formState.isDirty}>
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
                                        <Input {...field} />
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
