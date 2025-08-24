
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
        slug: 'fintech-app-gen-z',
        title: 'Meanwhile',
        role: 'Development, Construction, Operation, Investment',
        summary: 'Launching \'Meanwhile\' online, a conscious property and development group changing the way we live and disrupting the industry.',
        description: 'This case study covers the end-to-end product design process, from initial user research and persona creation to wireframing, high-fidelity prototyping, and usability testing. The goal was to lower the barrier to entry for investing and personal finance.',
        imageUrl: 'https://placehold.co/1200x675/111111/eaeaea.png',
        tags: ['Site Design', 'UI/UX', 'Mobile App'],
        year: 2023,
        featured: true,
    },
    {
        slug: 'saas-analytics-dashboard',
        title: 'SaaS Analytics Dashboard',
        role: 'Product Designer',
        summary: 'A data-driven dashboard for a B2B SaaS platform, designed to deliver actionable insights at a glance.',
        description: 'This project involved translating complex datasets and user requirements into an intuitive and powerful interface. I focused on data visualization, component-based design, and creating a scalable design system to support future feature development.',
        imageUrl: 'https://placehold.co/1200x675/444444/eaeaea.png',
        tags: ['Product Design', 'Data Visualization', 'Design System'],
        year: 2022,
        featured: true,
    },
    {
        slug: 'enterprise-design-system',
        title: 'Enterprise Design System',
        role: 'Design Systems Lead',
        summary: 'Building and scaling a comprehensive design system for a suite of enterprise software products.',
        description: 'I led the initiative to create a single source of truth for the company\'s design language. This involved a full component audit, establishing design principles, and creating extensive documentation for both designers and developers to ensure consistency and efficiency across all products.',
        imageUrl: 'https://placehold.co/1200x675/777777/eaeaea.png',
        tags: ['Design System', 'UI Engineering'],
        year: 2022,
        featured: true,
    },
    {
        slug: 'healthcare-patient-portal',
        title: 'Healthcare Patient Portal',
        role: 'UX/UI Designer',
        summary: 'Redesigning a patient portal to improve user experience and accessibility for a major healthcare provider.',
        description: 'This project focused on user-centric design, simplifying complex medical information and appointment scheduling. We conducted extensive user interviews and accessibility testing to ensure the platform was usable for a diverse range of patients.',
        imageUrl: 'https://placehold.co/1200x675/222222/eaeaea.png',
        tags: ['UX Research', 'UI/UX', 'Accessibility'],
        year: 2021,
        featured: false,
    },
    {
        slug: 'e-commerce-checkout-flow',
        title: 'E-commerce Checkout Flow',
        role: 'Product Designer',
        summary: 'Optimizing the checkout process for an online retailer to reduce cart abandonment and increase conversions.',
        description: 'Through A/B testing and analysis of user behavior, I redesigned the multi-step checkout process into a streamlined, single-page experience. The new design significantly improved key business metrics and user satisfaction.',
        imageUrl: 'https://placehold.co/1200x675/555555/eaeaea.png',
        tags: ['Product Design', 'CRO', 'E-commerce'],
        year: 2020,
        featured: false,
    },
    {
        slug: 'ai-powered-learning-tool',
        title: 'AI-Powered Learning Tool',
        role: 'Interaction Designer',
        summary: 'Designing the user interface for a generative AI tool that helps students with their homework.',
        description: 'The challenge was to create a trustworthy and engaging interface for an AI assistant. I focused on the conversational UI, loading states, and how to present AI-generated content in a clear and responsible manner.',
        imageUrl: 'https://placehold.co/1200x675/888888/eaeaea.png',
        tags: ['Interaction Design', 'AI/ML', 'UI/UX'],
        year: 2023,
        featured: false,
    },
    {
        slug: 'smart-home-iot-app',
        title: 'Smart Home IoT App',
        role: 'Lead Product Designer',
        summary: 'An application to control and monitor a variety of smart home devices from a single interface.',
        description: 'This project involved creating a cohesive user experience across multiple device types (lights, thermostats, security cameras). I developed a scalable card-based UI that could adapt to different device controls and states.',
        imageUrl: 'https://placehold.co/1200x675/333333/eaeaea.png',
        tags: ['Product Design', 'IoT', 'Mobile App'],
        year: 2022,
        featured: false,
    },
    {
        slug: 'travel-social-network',
        title: 'Travel Social Network',
        role: 'Product Designer',
        summary: 'A concept for a niche social network for backpackers and solo travelers to connect and share tips.',
        description: 'A personal project to explore concepts around community-building and location-based features. The design includes profile pages, interactive maps, and a messaging system, all tailored to the needs of travelers.',
        imageUrl: 'https://placehold.co/1200x675/666666/eaeaea.png',
        tags: ['Concept', 'UI/UX', 'Mobile App'],
        year: 2021,
        featured: false,
    }
];
