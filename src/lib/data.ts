
export type Project = {
    slug: string;
    title: string;
    role: string;
    summary: string;
    description: string;
    coverImageUrl: string;
    additionalImageUrls: string[];
    tags: string[];
    year: number;
    featured: boolean;
};
