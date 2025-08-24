import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ProjectCard } from './_components/project-card';
import { projects } from '@/lib/data';

export default function Home() {
  return (
    <div className="space-y-24 md:space-y-32">
       <section className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight">
              Product Designer & Visual Artist
            </h1>
            <p className="text-lg text-muted-foreground">
              I design and build beautiful, user-centric digital experiences that solve real problems and delight users.
            </p>
            <Button asChild size="lg">
              <Link href="/contact">Get in Touch <ArrowRight className="ml-2" /></Link>
            </Button>
          </div>
          <div className="hidden md:block">
            {/* Placeholder for a potential future visual element */}
          </div>
        </section>


        <section id="featured-projects">
            <h2 className="font-headline text-3xl md:text-4xl font-bold mb-8">Featured Projects</h2>
            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
                {projects.filter(p => p.featured).map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>
             <div className="text-center mt-16">
                <Button asChild variant="outline" size="lg">
                    <Link href="/projects">
                        View All Projects <ArrowRight className="ml-2" />
                    </Link>
                </Button>
            </div>
        </section>
    </div>
  );
}
