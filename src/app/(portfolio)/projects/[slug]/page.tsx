
import { getProject } from '@/lib/store/projects.server';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import ReactMarkdown from 'react-markdown';
import { Project } from '@/lib/data';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project: Project | null = await getProject(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <div className='container mx-auto px-4 md:px-8'>
      <article className="space-y-8">
        <header className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-headline font-bold">{project.title}</h1>
            <div className="flex flex-wrap gap-2">
            {project.tags.map(tag => (
                <Badge key={tag} variant="secondary">{tag}</Badge>
            ))}
            </div>
        </header>

        <div className="aspect-video overflow-hidden rounded-lg border relative">
          <Image
            src={project.coverImageUrl || 'https://placehold.co/1200x675.png'}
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

        {project.additionalImageUrls && project.additionalImageUrls.length > 0 && (
            <section className="space-y-4">
                <h2 className="text-2xl font-headline font-bold border-t pt-8">Project Gallery</h2>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {project.additionalImageUrls.map((url, index) => (
                        <div key={index} className="aspect-video overflow-hidden rounded-lg border relative">
                            <Image 
                                src={url}
                                alt={`${project.title} gallery image ${index + 1}`}
                                fill
                                className="object-cover"
                                data-ai-hint="project gallery image"
                            />
                        </div>
                    ))}
                </div>
            </section>
        )}
      </article>
    </div>
  );
}
