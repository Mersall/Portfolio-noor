import { ProjectRow } from '../_components/project-row';
import { projects } from '@/lib/data';

export default function ProjectsPage() {
  return (
    <div>
      <h1 className="text-6xl md:text-8xl font-headline font-medium mb-16 md:mb-24">All Projects</h1>
      <div className="space-y-8">
        {projects.map(project => (
          <ProjectRow key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}