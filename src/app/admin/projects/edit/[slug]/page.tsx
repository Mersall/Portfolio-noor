
'use client';

import { ProjectForm } from '../../_components/project-form';
import { getProjectClient } from '@/lib/store/projects.server';
import { notFound } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Project } from '@/lib/data';
import { Loader2 } from 'lucide-react';

export default function EditProjectPage({ params }: { params: { slug: string } }) {
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
      async function fetchProject() {
          try {
              const fetchedProject = await getProjectClient(params.slug);
              if (!fetchedProject) {
                  notFound();
              } else {
                setProject(fetchedProject);
              }
          } catch(error) {
              console.error(error);
              notFound();
          } finally {
              setLoading(false);
          }
      }
      fetchProject();
  }, [params.slug]);

  if (loading) {
    return (
        <div className="flex justify-center items-center h-48">
            <Loader2 className="h-8 w-8 animate-spin" />
            <p className="ml-2">Loading project...</p>
        </div>
    );
  }
  
  if (!project) {
    return notFound();
  }

  return <ProjectForm project={project} />;
}
