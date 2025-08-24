import { Button } from '@/components/ui/button';
import { ArrowDown, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ProjectCard } from './(portfolio)/_components/project-card';
import { Header } from './(portfolio)/_components/header';
import { Footer } from './(portfolio)/_components/footer';
import { projects } from '@/lib/data';

export default function Home() {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 md:px-8">
        <section className="min-h-[calc(100vh-4rem)] flex flex-col items-center justify-center text-center py-20 md:py-32">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-primary/10 rounded-full blur-3xl -z-10"></div>
          <h1 className="font-headline text-5xl md:text-8xl font-bold tracking-tighter text-primary animate-fade-in-up">
            Visual Storyteller
          </h1>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto animate-fade-in-up animation-delay-300">
            I craft compelling visual narratives and user-centered designs that bridge the gap between art and technology.
          </p>
          <div className="mt-10 animate-fade-in-up animation-delay-600">
            <Button asChild size="lg" variant="ghost">
              <Link href="#featured-projects">
                <ArrowDown className="mr-2" />
                Scroll to explore
              </Link>
            </Button>
          </div>
        </section>

        <section id="featured-projects" className="py-24">
            <h2 className="font-headline text-4xl md:text-5xl font-bold text-center mb-16">Featured Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.slice(0, 3).map((project) => (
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
      </main>
      <Footer />
    </>
  );
}
