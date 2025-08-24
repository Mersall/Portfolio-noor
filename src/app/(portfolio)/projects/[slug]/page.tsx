
import { getProject } from '@/lib/store/projects';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import ReactMarkdown from 'react-markdown';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.slug);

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

      <div className="aspect-video overflow-hidden rounded-lg border relative">
        <Image
          src={project.imageUrl || 'https://placehold.co/1200x675.png'}
          alt={project.title}
          fill
          className="w-full h-full object-cover"
          data-ai-hint="project hero image"
          priority
        />
      </div>

      <div className="prose prose-lg max-w-none dark:prose-invert">
        <p className="lead text-xl text-muted-foreground">{project.summary}</p>
        <ReactMarkdown>{project.description}</ReactMarkdown>
      </div>
    </article>
  );
}
