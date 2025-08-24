import { ProjectCard } from '../_components/project-card';
import { projects } from '@/lib/data';

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="text-4xl font-headline font-bold mb-2">All Projects</h1>
      <p className="text-lg text-muted-foreground mb-12">A collection of my creative work.</p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map(project => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
