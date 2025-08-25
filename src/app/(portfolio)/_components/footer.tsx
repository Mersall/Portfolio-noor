
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Linkedin } from "lucide-react";
import type { SiteSettings } from "@/lib/store/settings";

const MailIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 7.00005L10.2 11.65C11.2667 12.45 12.7333 12.45 13.8 11.65L20 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
)

const InstagramIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M16 11.37a4 4 0 1 1-8 0 4 4 0 0 1 8 0z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M17.5 6.5h.01" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
)

const BehanceIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8.5 10.5h-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M3.5 7.5h5a2 2 0 0 1 2 2v0a2 2 0 0 1-2 2h-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11.5 15H17c.667 0 2 .4 2 2s-1.333 2-2 2h-5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M11.5 15c1.105 0 2-.895 2-2s-.895-2-2-2h-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M20.5 7h-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
)


export function Footer({ settings }: { settings: SiteSettings | null }) {
    const linkedinUrl = settings?.linkedinUrl;
    const instagramUrl = settings?.instagramUrl;
    const behanceUrl = settings?.behanceUrl;
    const email = settings?.email || 'hello@artfolio.com';

    return (
        <footer className="py-16">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t pt-8">
                    <p className="text-muted-foreground text-sm">&copy; {new Date().getFullYear()} Artfolio Interactive. All Rights Reserved.</p>
                    <div className="flex items-center gap-2">
                        {linkedinUrl && (
                             <Button variant="ghost" size="icon" asChild>
                                <Link href={linkedinUrl} target="_blank"><Linkedin /></Link>
                            </Button>
                        )}
                         {instagramUrl && (
                             <Button variant="ghost" size="icon" asChild>
                                <Link href={instagramUrl} target="_blank"><InstagramIcon /></Link>
                            </Button>
                        )}
                        {behanceUrl && (
                             <Button variant="ghost" size="icon" asChild>
                                <Link href={behanceUrl} target="_blank"><BehanceIcon /></Link>
                            </Button>
                        )}
                        <Button variant="ghost" size="icon" asChild>
                            <Link href={`mailto:${email}`}><MailIcon /></Link>
                        </Button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
