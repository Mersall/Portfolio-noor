'use client';
import { motion } from 'framer-motion';
import { projects } from '@/lib/data';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';

const HeroBlob = dynamic(() => import('./_components/hero-blob').then(m => m.HeroBlob), {
    ssr: false,
});


export default function Home() {
  return (
    <div className="space-y-16 md:space-y-24 relative">
        <section className="relative flex flex-col justify-center items-center text-center min-h-[80vh]">
            <HeroBlob />
            <div className='relative z-10'>
                <h1 className="text-2xl md:text-3xl font-medium tracking-tight max-w-2xl mx-auto">
                    Hi, I'm James—a digital product designer based in Amsterdam. I enjoy crafting products with a focus on user experience and visual design.
                </h1>
                <p className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
                    Selected works below <ArrowDown className="h-4 w-4" />
                </p>
            </div>
        </section>


        <section id="featured-projects">
            <h2 className="font-headline text-base font-medium text-muted-foreground mb-8 sr-only">Featured Projects</h2>
            <div className="flex flex-col gap-16 md:gap-24">
                {projects.filter(p => p.featured).map((project, idx) => (
                     <Link href={`/projects/${project.slug}`} key={project.slug}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, amount: 0.2 }}
                            transition={{ duration: 0.5 }}
                            className="group"
                        >
                            <div className="relative aspect-video rounded-lg overflow-hidden mb-4">
                                <Image 
                                    src={project.imageUrl}
                                    alt={project.title}
                                    fill
                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                    data-ai-hint="project hero image"
                                />
                                <div className="absolute inset-0 bg-black/20"></div>
                                <h3 className="absolute inset-0 flex items-center justify-center text-6xl md:text-8xl font-serif text-white font-medium">
                                    {project.title}
                                </h3>
                                <div className="absolute top-4 left-4 text-white font-mono text-lg md:text-xl font-medium [writing-mode:vertical-lr] mix-blend-difference">
                                    0{idx + 1}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 items-start mt-4">
                                <div className="md:col-span-1">
                                     <p className="text-foreground/80">{project.role}</p>
                                    <p className="text-muted-foreground text-sm">{project.tags.slice(0, 2).join(' / ')}</p>
                                </div>
                                <div className="md:col-span-1">
                                    <p className="text-muted-foreground">{project.summary}</p>
                                </div>
                                <div className="md:col-span-1 md:text-right">
                                     <Button variant="outline" className="shrink-0">Full Project</Button>
                                </div>
                            </div>
                        </motion.div>
                    </Link>
                ))}
            </div>
        </section>
    </div>
  );
}
