import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/data";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-out group-hover:shadow-xl group-hover:bg-card/60">
        <div className="aspect-[4/3] overflow-hidden">
          <Image
            src={project.imageUrl}
            alt={project.title}
            width={600}
            height={450}
            className="object-cover w-full h-full transition-transform duration-300 ease-out group-hover:scale-105"
            data-ai-hint="project image"
          />
        </div>
        <CardContent className="p-6">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-headline text-xl font-bold">{project.title}</h3>
              <p className="text-muted-foreground mt-1">{project.summary}</p>
            </div>
            <ArrowUpRight className="h-6 w-6 text-muted-foreground transition-transform duration-300 ease-out group-hover:translate-x-1 group-hover:-translate-y-1" />
          </div>
           <div className="flex gap-2 mt-4">
              {project.tags.map(tag => <span key={tag} className="text-xs text-primary font-medium">{tag.toUpperCase()}</span>)}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
