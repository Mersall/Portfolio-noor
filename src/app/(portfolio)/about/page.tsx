import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Download } from "lucide-react";

export default function AboutPage() {
    return (
        <div className="grid md:grid-cols-3 gap-8 md:gap-16 items-center">
            <div className="md:col-span-1">
                <div className="aspect-square relative rounded-lg overflow-hidden border">
                    <Image src="https://placehold.co/400x400.png" alt="Artist Portrait" fill className="object-cover" data-ai-hint="artist portrait" />
                </div>
            </div>
            <div className="md:col-span-2 space-y-6">
                <h1 className="text-4xl font-headline font-bold">About Me</h1>
                <div className="prose prose-lg dark:prose-invert max-w-none">
                    <p>
                        Hello! I'm an artist and designer with a passion for creating intuitive, beautiful, and functional user experiences. With a background in fine arts and a love for technology, I bridge the gap between aesthetics and usability.
                    </p>
                    <p>
                        My work is driven by empathy for the user and a meticulous attention to detail. I believe that good design is not just about how it looks, but about how it feels and functions. I strive to create products that are not only visually appealing but also a joy to use.
                    </p>
                    <p>
                        When I'm not designing, you can find me sketching in a coffee shop, exploring new hiking trails, or getting lost in a good book.
                    </p>
                </div>
                <Button asChild>
                    <Link href="#">
                        <Download className="mr-2" />
                        Download My Resume
                    </Link>
                </Button>
            </div>
        </div>
    );
}
