import { projects, Project } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export default function ProjectPage({ params }: ProjectPageProps) {
  const project = getProject(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="space-y-8">
      <h1 className="text-4xl md:text-5xl font-headline font-bold">{project.title}</h1>
      <div className="flex flex-wrap gap-2">
        {project.tags.map(tag => (
          <Badge key={tag} variant="secondary">{tag}</Badge>
        ))}
      </div>

      <div className="aspect-video overflow-hidden rounded-lg border">
        <Image
          src={project.imageUrl}
          alt={project.title}
          width={1200}
          height={675}
          className="w-full h-full object-cover"
          data-ai-hint="project hero image"
        />
      </div>

      <div className="prose prose-lg max-w-none dark:prose-invert">
        <p className="lead text-xl text-muted-foreground">{project.summary}</p>
        <p>{project.description}</p>
      </div>
    </article>
  );
}
