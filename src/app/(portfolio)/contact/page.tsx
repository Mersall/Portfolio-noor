
'use client';

import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage, FormDescription } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Mail, Linkedin, ArrowRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { submitContactForm } from '@/lib/store/messages';
import { useState, useEffect } from 'react';
import { getSettingsClient, SiteSettings } from '@/lib/store/settings';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export default function ContactPage() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  useEffect(() => {
    async function fetchSettings() {
      const fetchedSettings = await getSettingsClient();
      setSettings(fetchedSettings);
    }
    fetchSettings();
  }, []);

  const form = useForm<z.infer<typeof contactSchema>>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      message: '',
    },
  });

  const onSubmit = async (data: z.infer<typeof contactSchema>) => {
    setIsSubmitting(true);
    try {
      await submitContactForm(data);
      toast({
        title: "Message Sent!",
        description: "Thanks for reaching out. I'll get back to you soon.",
      });
      form.reset();
    } catch (error) {
       toast({
        title: "Error",
        description: "Could not send your message. Please try again later.",
        variant: "destructive",
      });
    } finally {
        setIsSubmitting(false);
    }
  };

  const contactEmail = settings?.email || 'hello@artfolio.com';
  const linkedinUrl = settings?.linkedinUrl || '#';

  return (
    <div className="container mx-auto px-4 md:px-8">
        <div className="grid md:grid-cols-2 gap-16 items-start">
            <div className="space-y-8">
                <div className="space-y-4">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold">
                        {settings?.contactPageTitle || "Let's Connect"}
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        {settings?.contactPageText || "Have a project in mind, a question, or just want to say hello? I'd love to hear from you. Fill out the form or reach out via email or social media."}
                    </p>
                </div>
                 <div className="space-y-4">
                    <Button variant="ghost" asChild className="text-lg w-full justify-start p-0 h-auto hover:bg-transparent hover:text-primary">
                        <a href={`mailto:${contactEmail}`}>
                            <Mail className="mr-4" />
                            {contactEmail}
                        </a>
                    </Button>
                     <Button variant="ghost" asChild className="text-lg w-full justify-start p-0 h-auto hover:bg-transparent hover:text-primary" disabled={!linkedinUrl || linkedinUrl === '#'}>
                        <Link href={linkedinUrl} target="_blank">
                            <Linkedin className="mr-4" />
                            Connect on LinkedIn
                        </Link>
                    </Button>
                </div>
            </div>
             <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                    <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Name</FormLabel>
                        <FormControl>
                            <Input placeholder="Your Name" {...field} />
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
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                            <Input type="email" placeholder="your.email@example.com" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                            <Textarea
                            placeholder="Tell me about your project or idea..."
                            className="min-h-[150px]"
                            {...field}
                            />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <Button type="submit" size="lg" className="w-full rounded-full bg-foreground text-background hover:bg-foreground/80" disabled={isSubmitting}>
                        {isSubmitting ? <Loader2 className="animate-spin" /> : 'Send Message'}
                        {!isSubmitting && <ArrowRight className="ml-2" />}
                    </Button>
                </form>
            </Form>
        </div>
    </div>
  );
}
