
'use client';

import { ProjectForm } from '../../_components/project-form';
import { projects } from '@/lib/data';
import { notFound } from 'next/navigation';

export default function EditProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find(p => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  return <ProjectForm project={project} />;
}
