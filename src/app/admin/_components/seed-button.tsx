
'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { createProject } from '@/lib/store/projects.client';
import { Loader2, Database } from 'lucide-react';
import type { Project } from '@/lib/data';

const sampleProjects: Omit<Project, 'slug' | 'coverImageUrl' | 'additionalImageUrls'>[] = [
    {
        title: "QuantumLeap",
        role: "Lead Product Designer",
        summary: "A revolutionary fintech platform for Gen-Z, designed to make investing intuitive and accessible through gamification.",
        description: "QuantumLeap was a ground-up project to rethink personal finance for a younger audience. My role involved extensive user research, creating a vibrant and engaging design system, and developing a seamless user experience from onboarding to the first investment. We used a combination of behavioral psychology and cutting-edge UI to lower the barrier to entry for investing. The final product saw a 40% higher engagement rate than initial projections.",
        tags: ["UI/UX", "Mobile App", "Fintech"],
        year: 2024,
        featured: true,
    },
    {
        title: "Aetherius",
        role: "UX/UI Consultant",
        summary: "A branding and website overhaul for a luxury sustainable travel agency, focusing on immersive storytelling.",
        description: "Aetherius required a digital presence that matched their high-end, eco-conscious travel packages. I led the redesign of their website, focusing on a narrative-driven approach with large-scale photography and interactive maps. The goal was to sell not just a trip, but an experience. The new site increased booking inquiries by 60% in the first quarter after launch.",
        tags: ["Branding", "Web Design", "Storytelling"],
        year: 2023,
        featured: true,
    },
    {
        title: "NovaOS",
        role: "Design Systems Architect",
        summary: "Building a comprehensive design system from scratch for a complex suite of enterprise SaaS products.",
        description: "NovaOS was a massive undertaking to unify over a dozen separate enterprise applications under a single, cohesive design language. I was responsible for architecting the entire system, from atomic components to complex data visualization patterns. The project improved development efficiency by over 200% and created a consistent, high-quality user experience across the entire product line.",
        tags: ["Design Systems", "SaaS", "Enterprise"],
        year: 2023,
        featured: false,
    },
    {
        title: "BioVerse",
        role: "Lead UI Designer",
        summary: "A mobile application for a biotech startup that allows researchers to visualize and interact with 3D genetic models.",
        description: "BioVerse presented the unique challenge of displaying highly complex scientific data on a small screen. I designed an intuitive interface with gesture-based controls that allowed scientists to manipulate, annotate, and share 3D models of proteins and DNA strands. The app is now used by researchers in over 50 universities worldwide.",
        tags: ["Mobile App", "Data Visualization", "Biotech"],
        year: 2022,
        featured: true,
    },
    {
        title: "Echoes",
        role: "Creative Director & Designer",
        summary: "An interactive web experience for a documentary film, exploring historical events through archival footage and audio.",
        description: "Echoes was an experimental project to create a non-linear narrative for a documentary film's web presence. I designed an immersive 'digital archive' where users could explore stories at their own pace. The project was recognized with an Awwwards Site of the Day for its innovative use of web technologies and compelling user experience.",
        tags: ["Web Design", "Interactive", "Art Direction"],
        year: 2022,
        featured: false,
    }
];

const projectImages = [
    'https://images.unsplash.com/photo-1629581678214-f31b21fed4fd?q=80&w=1200&auto=format&fit=crop', // Fintech
    'https://images.unsplash.com/photo-1506929562872-bb421503c74e?q=80&w=1200&auto=format&fit=crop', // Travel
    'https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?q=80&w=1200&auto=format&fit=crop', // SaaS
    'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=1200&auto=format&fit=crop', // Biotech
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1200&auto=format&fit=crop'  // Interactive
]


const createSlug = (title: string) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '');
};

export function SeedButton() {
    const [isSeeding, setIsSeeding] = useState(false);
    const { toast } = useToast();

    const handleSeed = async () => {
        setIsSeeding(true);
        try {
            toast({ title: "Seeding database...", description: "Please wait, this may take a moment." });

            const promises = sampleProjects.map((proj, index) => {
                 const slug = createSlug(proj.title);
                 const projectData = {
                    ...proj,
                    slug,
                    coverImageUrl: projectImages[index],
                    additionalImageUrls: [],
                };
                return createProject(projectData as any); // Cast needed due to file properties which are absent
            });

            await Promise.all(promises);

            toast({
                title: "Database Seeded!",
                description: "5 sample projects have been added to your portfolio.",
            });
            
            // Optionally refresh the page to see the new projects in the dashboard.
            // You can also navigate away and back to see the changes.
            window.location.reload();


        } catch (error: any) {
            console.error("Failed to seed database:", error);
            toast({
                title: "Seeding Failed",
                description: error.message || "Could not seed the database. Check the console for details.",
                variant: "destructive",
            });
        } finally {
            setIsSeeding(false);
        }
    };

    return (
        <Button onClick={handleSeed} disabled={isSeeding}>
            {isSeeding ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
                <Database className="mr-2" />
            )}
            {isSeeding ? 'Seeding...' : 'Seed Sample Projects'}
        </Button>
    );
}
