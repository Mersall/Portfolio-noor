import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Download } from "lucide-react";
import { getSettings } from "@/lib/store/settings.server";
import ReactMarkdown from "react-markdown";
import { fixCloudinaryUrl } from "@/lib/cloudinary-url-fix";

export default async function AboutPage() {
    const settings = await getSettings();
    const aboutText = settings?.aboutMeText || "Hello! I'm an artist and designer with a passion for creating intuitive, beautiful, and functional user experiences...";
    const resumeUrl = fixCloudinaryUrl(settings?.resumeUrl || '#');
    const aboutMeImageUrl = settings?.aboutMeImageUrl || 'https://placehold.co/400x400.png';

    return (
        <div className="container mx-auto px-4 md:px-8">
            <div className="grid md:grid-cols-3 gap-8 md:gap-16 items-start">
                <div className="md:col-span-1">
                    <div className="aspect-square relative rounded-lg overflow-hidden">
                        <Image src={aboutMeImageUrl} alt="Artist Portrait" fill className="object-cover" data-ai-hint="artist portrait" />
                    </div>
                </div>
                <div className="md:col-span-2 space-y-8">
                    <h1 className="text-4xl md:text-5xl font-headline font-bold">About Me</h1>
                    <div className="prose prose-lg dark:prose-invert max-w-none">
                        <ReactMarkdown>{aboutText}</ReactMarkdown>
                    </div>
                    <Button asChild size="lg" className="rounded-full bg-foreground text-background hover:bg-foreground/80" disabled={!settings?.resumeUrl}>
                        <a href="/api/download-resume">
                            <Download className="mr-2" />
                            Download My Resume
                        </a>
                    </Button>
                </div>
            </div>
        </div>
    );
}
