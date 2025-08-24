
import Link from 'next/link';
import { Project } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';

type ProjectRowProps = {
  project: Project;
};

export function ProjectRow({ project }: ProjectRowProps) {
  return (
    <Link href={`/projects/${project.slug}`}>
        <div className="group grid grid-cols-1 md:grid-cols-4 gap-4 items-center border-b pb-8 transition-colors hover:border-foreground/50">
            <div className="md:col-span-2">
                <h3 className="text-3xl font-serif font-medium group-hover:underline">{project.title}</h3>
            </div>
            <div className="md:col-span-1">
                <p className="text-muted-foreground">{project.summary}</p>
            </div>
            <div className="md:col-span-1 flex justify-between items-center">
                <span className="text-muted-foreground">{project.year}</span>
                <ArrowUpRight className="h-8 w-8 text-muted-foreground transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
        </div>
    </Link>
  );
}
