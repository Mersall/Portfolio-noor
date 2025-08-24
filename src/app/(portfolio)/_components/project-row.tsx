import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";

type ProjectRowProps = {
  project: Project;
};

export function ProjectRow({ project }: ProjectRowProps) {
  return (
    <Link href={`/projects/${project.slug}`}>
      <div className="group flex flex-col md:flex-row justify-between items-start md:items-center py-6 border-b border-white/10 transition-colors hover:bg-white/5">
        <div className="flex-1">
          <h3 className="font-headline text-3xl md:text-5xl font-medium">{project.title}</h3>
        </div>
        <div className="flex-1 flex justify-start md:justify-end items-center gap-8 md:gap-16 mt-4 md:mt-0">
          <p className="text-muted-foreground text-base md:text-lg">{project.tags.join(' / ')}</p>
          <p className="text-muted-foreground text-base md:text-lg">{project.year}</p>
          <ArrowUpRight className="h-8 w-8 text-foreground transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </div>
      </div>
    </Link>
  );
}
