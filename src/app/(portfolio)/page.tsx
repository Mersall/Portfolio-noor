
'use client';
import { motion } from 'framer-motion';
import { Project } from '@/lib/data';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';
import { getProjects } from '@/lib/store/projects';
import { getSettings, SiteSettings } from '@/lib/store/settings';
import { Loader2 } from 'lucide-react';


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
                getProjects(),
                getSettings()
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

  const heroText = settings?.heroHeadline || "Welcome, I design and code digital experiences with craft and care. Selected works below ↓";

  if (loading) {
      return (
        <div className="flex flex-col justify-center items-center min-h-[calc(100vh-10rem)]">
            <Loader2 className="h-16 w-16 animate-spin" />
        </div>
      )
  }

  return (
    <div className="space-y-16 md:space-y-24 relative">
        <section className="relative flex flex-col md:flex-row items-center justify-center gap-8 min-h-[calc(100vh-10rem)] -mx-4 md:-mx-8">
            <div className='relative z-10 flex flex-col items-start text-left p-4 md:p-8 md:w-1/2'>
                <motion.h1 
                    variants={sentence}
                    initial="hidden"
                    animate="visible"
                    className="text-4xl sm:text-5xl md:text-6xl font-serif font-medium tracking-tight text-white md:text-foreground"
                >
                    {heroText.split(" ").map((word, index) => (
                        <motion.span key={word + "-" + index} variants={letter} className="inline-block mr-[0.25em]">
                            {word}
                        </motion.span>
                    ))}
                </motion.h1>
            </div>
             <div className="absolute inset-0 md:relative md:w-1/2 h-full">
                 <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
                    <Image 
                        src="https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop"
                        alt="Abstract mountain landscape"
                        width={600}
                        height={900}
                        className="h-full w-full object-cover"
                        priority
                        data-ai-hint="abstract landscape"
                    />
                    <div className="absolute inset-0 bg-black/30 md:hidden" />
                    <div 
                        className="absolute inset-0 bg-no-repeat bg-cover bg-center animate-blob-rotate z-10 mix-blend-lighten"
                        style={{ 
                            backgroundImage: `url('https://i.postimg.cc/2ymkN9N4/blob-haikei-2.png')`,
                        }}
                    />
                </div>
            </div>
        </section>


        <section id="featured-projects">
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
                                    src={project.imageUrl || 'https://placehold.co/1200x675.png'}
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
