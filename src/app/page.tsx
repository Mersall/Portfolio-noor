import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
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
        <section className="py-20 md:py-32 text-center">
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary">
            A Visual Artist & Product Designer
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            I create beautiful and usable interfaces, and I love what I do. This is a showcase of my favorite projects.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg">
              <Link href="/projects">View My Work</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">About Me</Link>
            </Button>
          </div>
        </section>

        <section className="py-16">
            <h2 className="font-headline text-3xl md:text-4xl font-bold text-center mb-12">Featured Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.slice(0, 3).map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                ))}
            </div>
            <div className="text-center mt-12">
                <Button asChild variant="outline">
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
