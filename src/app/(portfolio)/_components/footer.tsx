import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowUpRight, Linkedin } from "lucide-react";

const MailIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 7.00005L10.2 11.65C11.2667 12.45 12.7333 12.45 13.8 11.65L20 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
    </svg>
)


export function Footer() {
    return (
        <footer className="py-16">
            <div className="container mx-auto px-4 md:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t pt-8">
                     <Link href="/contact" className="text-4xl md:text-5xl font-headline font-medium hover-underline-animation flex items-center gap-4 group">
                        Get in touch
                        <ArrowUpRight className="h-10 w-10 transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" size="icon" asChild>
                            <Link href="#"><Linkedin /></Link>
                        </Button>
                        <Button variant="ghost" size="icon" asChild>
                            <Link href="mailto:hello@artfolio.com"><MailIcon /></Link>
                        </Button>
                    </div>
                </div>
            </div>
        </footer>
    );
}
