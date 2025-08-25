
'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Download, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { getSettings, SiteSettings } from "@/lib/store/settings";
import ReactMarkdown from "react-markdown";

export default function AboutPage() {
    const [settings, setSettings] = useState<SiteSettings | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getSettings().then(s => {
            setSettings(s);
            setLoading(false);
        });
    }, []);

    const aboutText = settings?.aboutMeText || "Hello! I'm an artist and designer with a passion for creating intuitive, beautiful, and functional user experiences...";

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        )
    }
    
    return (
        <div className="container mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-8 md:gap-16 items-start">
                <div className="md:col-span-1">
                    <div className="aspect-square relative rounded-lg overflow-hidden">
                        <Image src="https://placehold.co/400x400.png" alt="Artist Portrait" fill className="object-cover" data-ai-hint="artist portrait" />
                    </div>
                </div>
                <div className="md:col-span-2 space-y-8">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold">About Me</h1>
                    <div className="prose prose-lg dark:prose-invert max-w-none">
                        <ReactMarkdown>{aboutText}</ReactMarkdown>
                    </div>
                    <Button asChild size="lg" className="rounded-full bg-foreground text-background hover:bg-foreground/80">
                        <Link href="#">
                            <Download className="mr-2" />
                            Download My Resume
                        </Link>
                    </Button>
                </div>
            </div>
        </div>
    );
}
