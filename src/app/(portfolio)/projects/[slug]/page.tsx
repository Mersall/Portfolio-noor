import { getProject } from '@/lib/store/projects-server-only';
import { notFound } from 'next/navigation';
import EnhancedProjectPage from './enhanced-page';
import { ViewTracker } from './view-tracker';

type ProjectPageProps = {
  params: {
    slug: string;
  };
};

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = await getProject(params.slug);
  
  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} | Portfolio`,
    description: project.summary,
    openGraph: {
      title: project.title,
      description: project.summary,
      images: project.coverImageUrl ? [project.coverImageUrl] : [],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const project = await getProject(params.slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <EnhancedProjectPage project={project} />
      {/* Track view count - this runs on client side */}
      <ViewTracker projectId={project.slug} />
    </>
  );
}