'use client';
import { motion } from 'framer-motion';
import { projects } from '@/lib/data';
import { ProjectRow } from './_components/project-row';

const sentence = {
    hidden: { opacity: 1 },
    visible: {
        opacity: 1,
        transition: {
            delay: 0.2,
            staggerChildren: 0.08,
        },
    },
};

const letter = {
    hidden: { opacity: 0, y: 50 },
    visible: {
        opacity: 1,
        y: 0,
    },
};

export default function Home() {
  const heading1 = "Product Designer".split("");
  const heading2 = "& Visual Artist".split("");

  return (
    <div className="space-y-32 md:space-y-48">
       <section className="space-y-4 pt-16 md:pt-24">
            <motion.h1
                className="font-headline text-6xl md:text-8xl font-medium tracking-tight"
                variants={sentence}
                initial="hidden"
                animate="visible"
            >
                {heading1.map((char, index) => (
                    <motion.span key={char + "-" + index} variants={letter}>
                        {char}
                    </motion.span>
                ))}
            </motion.h1>
             <motion.h1
                className="font-headline text-6xl md:text-8xl font-medium tracking-tight"
                variants={sentence}
                initial="hidden"
                animate="visible"
            >
                {heading2.map((char, index) => (
                    <motion.span key={char + "-" + index} variants={letter}>
                        {char}
                    </motion.span>
                ))}
            </motion.h1>
            <motion.p 
                className="text-lg md:text-xl text-muted-foreground max-w-2xl pt-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 1.5, duration: 0.5 } }}
            >
              I design and build beautiful, user-centric digital experiences that solve real problems and delight users.
            </motion.p>
        </section>


        <section id="featured-projects">
            <h2 className="font-headline text-base font-medium text-muted-foreground mb-8">Featured Projects</h2>
            <div className="space-y-8">
                {projects.filter(p => p.featured).map((project, idx) => (
                    <motion.div
                        key={project.slug}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0, transition: { delay: 1.8 + idx * 0.1, duration: 0.5 } }}
                    >
                        <ProjectRow project={project} />
                    </motion.div>
                ))}
            </div>
        </section>
    </div>
  );
}
