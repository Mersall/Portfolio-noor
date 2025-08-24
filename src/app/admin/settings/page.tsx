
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
import { useEffect, useState } from 'react';

const settingsSchema = z.object({
  heroHeadline: z.string().min(1, 'Headline is required.'),
  aboutMeText: z.string().min(1, 'About Me text is required.'),
  linkedinUrl: z.string().url().or(z.literal('')),
  email: z.string().email().or(z.literal('')),
  
  // Theme
  colorPrimary: z.string().regex(/^hsl\(\d{1,3}, \d{1,3}%, \d{1,3}%\)$/, { message: 'Must be a valid HSL color string' }),
  colorBackground: z.string().regex(/^hsl\(\d{1,3}, \d{1,3}%, \d{1,3}%\)$/, { message: 'Must be a valid HSL color string' }),
  colorAccent: z.string().regex(/^hsl\(\d{1,3}, \d{1,3}%, \d{1,3}%\)$/, { message: 'Must be a valid HSL color string' }),
});

type SettingsFormValues = z.infer<typeof settingsSchema>;

// Helper to get HSL string from CSS variables
const getHslFromCss = (variable: string) => {
    if (typeof window === 'undefined') return 'hsl(0, 0%, 0%)';
    const style = getComputedStyle(document.documentElement);
    const value = style.getPropertyValue(variable).trim();
    if (!value) return 'hsl(0, 0%, 0%)';
    const [h, s, l] = value.split(' ').map(v => v.replace('%',''));
    return `hsl(${h}, ${s}%, ${l}%)`
}

// Helper to set HSL string to CSS variables
const setHslToCss = (variable: string, hslString: string) => {
    if (typeof window === 'undefined') return;
    const match = hslString.match(/hsl\((\d+),\s*(\d+)%,\s*(\d+)%\)/);
    if(match) {
        const [, h, s, l] = match;
        document.documentElement.style.setProperty(variable, `${h} ${s}% ${l}%`);
    }
}


export default function SettingsPage() {
    const { toast } = useToast();
    const [defaultValues, setDefaultValues] = useState<SettingsFormValues | null>(null);

    // Load initial values from localStorage or defaults
    useEffect(() => {
       const savedSettings = localStorage.getItem('siteSettings');
       if (savedSettings) {
           setDefaultValues(JSON.parse(savedSettings));
       } else {
           setDefaultValues({
                heroHeadline: "Welcome, I design and code digital experiences with craft and care. Selected works below ↓",
                aboutMeText: "Hello! I'm an artist and designer with a passion for creating intuitive, beautiful, and functional user experiences. With a background in fine arts and a love for technology, I bridge the gap between aesthetics and usability.\n\nMy work is driven by empathy for the user and a meticulous attention to detail. I believe that good design is not just about how it looks, but about how it feels and functions. I strive to create products that are not only visually appealing but also a joy to use.\n\nWhen I'm not designing, you can find me sketching in a coffee shop, exploring new hiking trails, or getting lost in a good book.",
                linkedinUrl: '#',
                email: 'hello@artfolio.com',
                colorPrimary: getHslFromCss('--primary'),
                colorBackground: getHslFromCss('--background'),
                colorAccent: getHslFromCss('--accent'),
           })
       }
    }, [])
    

  const form = useForm<SettingsFormValues>({
    resolver: zodResolver(settingsSchema),
    values: defaultValues || undefined // Use values instead of defaultValues to make it reactive
  });

  const onSubmit = (data: SettingsFormValues) => {
    // Save to localStorage for this prototype
    localStorage.setItem('siteSettings', JSON.stringify(data));

    // Update live CSS variables
    setHslToCss('--primary', data.colorPrimary);
    setHslToCss('--background', data.colorBackground);
    setHslToCss('--accent', data.colorAccent);

    toast({
        title: "Settings Saved",
        description: "Your site-wide settings have been updated."
    });
  };

  if (!defaultValues) {
      return <div>Loading settings...</div>
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex items-center justify-between">
            <h2 className="text-3xl font-headline font-bold">Site Settings</h2>
            <Button type="submit">Save Changes</Button>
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
                        <CardDescription>Customize the look and feel of your site.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <FormField
                            control={form.control}
                            name="colorPrimary"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Primary Color</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                    <FormDescription>e.g., hsl(0, 0%, 98%)</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="colorBackground"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Background Color</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                     <FormDescription>e.g., hsl(0, 0%, 7%)</FormDescription>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="colorAccent"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Accent Color</FormLabel>
                                    <FormControl>
                                        <Input {...field} />
                                    </FormControl>
                                     <FormDescription>e.g., hsl(0, 0%, 15%)</FormDescription>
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
