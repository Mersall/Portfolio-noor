import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Github, Twitter, Linkedin } from "lucide-react";

export function Footer() {
    return (
        <footer className="border-t bg-background">
            <div className="container mx-auto px-4 md:px-8 py-8 flex flex-col md:flex-row items-center justify-between">
                <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Artfolio. All rights reserved.</p>
                <div className="flex items-center gap-2 mt-4 md:mt-0">
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="#"><Github /></Link>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="#"><Twitter /></Link>
                    </Button>
                    <Button variant="ghost" size="icon" asChild>
                        <Link href="#"><Linkedin /></Link>
                    </Button>
                </div>
            </div>
        </footer>
    );
}
