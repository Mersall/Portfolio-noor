
export type Project = {
    slug: string;
    title: string;
    role: string;
    summary: string;
    description: string;
    imageUrl: string;
    tags: string[];
    year: number;
    featured: boolean;
};

// This mock data is no longer used directly but can be kept for reference 
// or for seeding the database initially.
export const projects: Project[] = [
    {
        slug: 'fintech-app-gen-z',
        title: 'Meanwhile',
        role: 'Development, Construction, Operation, Investment',
        summary: 'Launching \'Meanwhile\' online, a conscious property and development group changing the way we live and disrupting the industry.',
        description: 'This case study covers the end-to-end product design process, from initial user research and persona creation to wireframing, high-fidelity prototyping, and usability testing. The goal was to lower the barrier to entry for investing and personal finance.',
        imageUrl: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=1200&auto=format&fit=crop',
        tags: ['Site Design', 'UI/UX', 'Mobile App'],
        year: 2023,
        featured: true,
    },
];
