'use client';
import { motion } from 'framer-motion';
import { projects } from '@/lib/data';
import { ProjectRow } from './_components/project-row';
import { ArrowDown } from 'lucide-react';
import dynamic from 'next/dynamic';

const HeroBlob = dynamic(() => import('./_components/hero-blob').then(m => m.HeroBlob), {
    ssr: false,
});


export default function Home() {
  return (
    <div className="space-y-32 md:space-y-48 relative">
        <section className="relative flex flex-col justify-center items-center text-center min-h-[60vh] md:min-h-[70vh]">
            <HeroBlob />
            <div className='relative z-10'>
                <h1 className="text-2xl md:text-3xl font-medium tracking-tight">
                    Welcome, I design and code digital experiences with craft and care.
                </h1>
                <p className="flex items-center justify-center gap-2 mt-4 text-muted-foreground">
                    Selected works below <ArrowDown className="h-4 w-4" />
                </p>
            </div>
        </section>


        <section id="featured-projects">
            <h2 className="font-headline text-base font-medium text-muted-foreground mb-8 sr-only">Featured Projects</h2>
            <div className="space-y-8">
                {projects.filter(p => p.featured).map((project, idx) => (
                    <motion.div
                        key={project.slug}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.5 }}
                        transition={{ delay: idx * 0.1, duration: 0.5 }}
                    >
                        <ProjectRow project={project} />
                    </motion.div>
                ))}
            </div>
        </section>
    </div>
  );
}
