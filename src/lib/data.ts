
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

export const projects: Project[] = [
    {
        slug: 'aura-meditation-app',
        title: 'Aura Meditation App',
        role: 'Lead UX/UI Designer',
        summary: 'A calming and intuitive mobile app for guided meditation and mindfulness.',
        description: 'Aura is a project focused on creating a serene digital space. The design uses soft gradients and minimalist icons to foster a peaceful user experience. I led the UX research and UI design from concept to final prototype.',
        imageUrl: 'https://placehold.co/1200x675.png',
        tags: ['UX Design', 'Mobile App'],
        year: 2023,
        featured: true,
    },
    {
        slug: 'nomad-travel-planner',
        title: 'Nomad Travel Planner',
        role: 'Product Designer & Frontend Developer',
        summary: 'A comprehensive web platform for planning and booking bespoke travel itineraries.',
        description: 'Nomad was a complex project involving multi-step booking flows and interactive maps. The challenge was to simplify a feature-rich platform into an elegant and easy-to-navigate interface for users.',
        imageUrl: 'https://placehold.co/1200x675.png',
        tags: ['Web Design', 'Branding'],
        year: 2022,
        featured: true,
    },
    {
        slug: 'veridian-dynamics-rebrand',
        title: 'Veridian Dynamics Rebrand',
        role: 'Lead Brand & Web Designer',
        summary: 'A complete brand identity overhaul for a leading tech innovation company.',
        description: 'This project involved creating a new visual language, from the logo and color palette to marketing materials and a new website. The goal was to reflect Veridian\'s cutting-edge technology with a modern and bold aesthetic.',
        imageUrl: 'https://placehold.co/1200x675.png',
        tags: ['Branding', 'Web Design'],
        year: 2022,
        featured: true,
    },
    {
        slug: 'cyberspace-illustrations',
        title: 'Cyberspace Illustrations',
        role: 'Illustrator & Art Director',
        summary: 'A series of editorial illustrations for a feature on the future of the internet.',
        description: 'These illustrations explore themes of digital identity, virtual reality, and the interconnectedness of our online lives. The style is a mix of abstract shapes and neon-drenched colors.',
        imageUrl: 'https://placehold.co/1200x675.png',
        tags: ['Illustration', 'Art Direction'],
        year: 2021,
        featured: false,
    },
    {
        slug: 'eco-friendly-packaging',
        title: 'Eco-Friendly Packaging',
        role: 'Packaging Designer',
        summary: 'Sustainable and beautiful packaging design for an organic skincare line.',
        description: 'The brief was to create packaging that was both environmentally conscious and luxurious. I used recycled materials and a minimalist, nature-inspired design to align with the brand\'s core values.',
        imageUrl: 'https://placehold.co/1200x675.png',
        tags: ['Packaging', 'Branding'],
        year: 2020,
        featured: false,
    },
    {
        slug: 'data-driven-dashboards',
        title: 'Data-Driven Dashboards',
        role: 'UI/UX Designer',
        summary: 'Intuitive and powerful data visualization for a financial analytics platform.',
        description: 'I designed a series of dashboards that transform complex financial data into clear, actionable insights. The focus was on usability and creating a highly customizable user experience.',
        imageUrl: 'https://placehold.co/1200x675.png',
        tags: ['UI Design', 'Data Viz'],
        year: 2023,
        featured: false,
    },
];
