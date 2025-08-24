export type Project = {
    slug: string;
    title: string;
    summary: string;
    description: string;
    imageUrl: string;
    tags: string[];
    featured: boolean;
};

export const projects: Project[] = [
    {
        slug: 'project-one',
        title: 'Project One',
        summary: 'A brief and catchy summary of the first project.',
        description: 'This is a longer description for Project One. It details the challenges, processes, and outcomes. It was a great learning experience where I focused on user-centric design and scalable architecture.',
        imageUrl: 'https://placehold.co/600x400.png',
        tags: ['UX Design', 'Branding'],
        featured: true,
    },
    {
        slug: 'project-two',
        title: 'Project Two',
        summary: 'An engaging summary for the second amazing project.',
        description: 'This is a longer description for Project Two. It details the challenges, processes, and outcomes. The focus here was on creating a cohesive brand identity and a seamless user experience across all platforms.',
        imageUrl: 'https://placehold.co/600x400.png',
        tags: ['Web Development', 'React'],
        featured: true,
    },
    {
        slug: 'project-three',
        title: 'Project Three',
        summary: 'A short and sweet summary for the third project.',
        description: 'This is a longer description for Project Three. It details the challenges, processes, and outcomes. This project involved a deep dive into data visualization and creating intuitive dashboards for complex datasets.',
        imageUrl: 'https://placehold.co/600x400.png',
        tags: ['Data Viz', 'UI Design'],
        featured: true,
    },
    {
        slug: 'project-four',
        title: 'Project Four',
        summary: 'A summary for the fourth project, which is also great.',
        description: 'This is a longer description for Project Four. It details the challenges, processes, and outcomes. It pushed the boundaries of mobile-first design and performance optimization.',
        imageUrl: 'https://placehold.co/600x400.png',
        tags: ['Mobile App', 'Flutter'],
        featured: false,
    },
];
