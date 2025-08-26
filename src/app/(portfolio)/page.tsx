
'use client';
import { motion } from 'framer-motion';
import { Project } from '@/lib/data';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { getProjectsClient, getFeaturedProjectsClient } from '@/lib/store/projects.server';
import { getSettingsClient } from '@/lib/store/settings';
import type { SiteSettings } from '@/lib/store/settings';
import { Loader2 } from 'lucide-react';
import { HeroWebGL } from './_components/hero-webgl';


const sentence = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            delay: 0.5,
            staggerChildren: 0.08,
        },
    },
}

const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
    },
}

export default function Home() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
        try {
            setLoading(true);
            const [fetchedProjects, fetchedSettings] = await Promise.all([
                getProjectsClient(),
                getSettingsClient()
            ]);
            setProjects(fetchedProjects.filter(p => p.featured));
            setSettings(fetchedSettings);
        } catch (error) {
            console.error("Failed to fetch data", error);
        } finally {
            setLoading(false);
        }
    }
    fetchData();
  }, []);

  const heroText = settings?.heroHeadline || "Welcome, I design and code digital experiences with craft and care. Selected works below";

  if (loading && !settings) {
      return (
        <div className="flex flex-col justify-center items-center min-h-[calc(100vh-10rem)]">
            <Loader2 className="h-16 w-16 animate-spin" />
        </div>
      )
  }

  return (
    <div className="space-y-16 md:space-y-24 relative -mt-16 md:-mt-24">
         <section 
            className="relative flex flex-col items-start justify-end text-left p-4 md:p-8"
            style={{ height: 'calc(100vh - 4rem)'}}
        >
            <HeroWebGL />
            <div className='relative z-10 w-full max-w-4xl'>
                <motion.div 
                    className="flex items-end gap-4"
                    variants={sentence}
                    initial="hidden"
                    animate="visible"
                    >
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium tracking-tight text-white">
                        {heroText.split(" ").map((word, index) => (
                            <motion.span key={word + "-" + index} variants={letter} className="inline-block mr-[0.25em]">
                                {word}
                            </motion.span>
                        ))}
                    </h1>
                     <motion.a 
                        href="#featured-projects"
                        className="text-white shrink-0"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0, transition: { delay: 1.5, duration: 0.5 } }}
                     >
                        <ArrowDown className="w-8 h-8 md:w-12 md:h-12 animate-bounce" />
                    </motion.a>
                </motion.div>
            </div>
        </section>


        <section id="featured-projects" className="container mx-auto px-4 md:px-8">
            <h2 className="font-headline text-base font-medium text-muted-foreground mb-8 sr-only">Featured Projects</h2>
            <div className="flex flex-col gap-16 md:gap-24">
                {projects.map((project, idx) => (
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
                                    src={project.coverImageUrl || 'https://placehold.co/1200x675.png'}
                                    alt={project.title}
                                    fill
                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500 ease-in-out"
                                    data-ai-hint="project hero image"
                                    priority={idx === 0}
                                />
                                <div className="absolute inset-0 bg-black/40 transition-all duration-300 group-hover:bg-transparent"></div>
                                <h3 className="absolute inset-0 flex items-center justify-center text-6xl md:text-8xl font-serif text-white font-medium">
                                    {project.title}
                                </h3>
                                <div className="absolute top-4 left-4 text-white font-mono text-lg md:text-xl font-medium [writing-mode:vertical-lr] mix-blend-difference">
                                    0{idx + 1}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-8 items-start mt-4">
                                <div className="md:col-span-1">
                                     <p className="text-foreground/80">{project.role} — {project.tags.slice(0, 1).join(' / ')}</p>
                                </div>
                                <div className="md:col-span-1">
                                    <p className="text-muted-foreground">{project.summary}</p>
                                </div>
                                <div className="md:col-span-1 md:text-right">
                                     <Button variant="default" className="shrink-0 rounded-full bg-foreground text-background hover:bg-foreground/80">Full Project</Button>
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
