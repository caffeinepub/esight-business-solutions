import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface BlogPost {
    title: string;
    content: string;
    date: Time;
    published: boolean;
    slug: string;
    author: string;
    excerpt: string;
    category: string;
}
export type Time = bigint;
export interface PortfolioProject {
    client: string;
    title: string;
    featured: boolean;
    description: string;
    results: string;
    shortDescription: string;
    technologies: Array<string>;
    category: string;
}
export interface CaseStudy {
    title: string;
    challenge: string;
    results: string;
    solution: string;
    technologies: Array<string>;
    industry: string;
}
export interface CareerApplication {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
    position: string;
}
export interface ContactInquiry {
    service: string;
    name: string;
    email: string;
    message: string;
    timestamp: Time;
    phone: string;
}
export interface Testimonial {
    clientName: string;
    role: string;
    company: string;
    message: string;
    rating: bigint;
}
export interface backendInterface {
    addCaseStudy(title: string, industry: string, challenge: string, solution: string, results: string, technologies: Array<string>): Promise<void>;
    addPortfolioProject(title: string, description: string, shortDescription: string, category: string, technologies: Array<string>, client: string, results: string, featured: boolean): Promise<void>;
    addTestimonial(clientName: string, company: string, role: string, message: string, rating: bigint): Promise<void>;
    createBlogPost(title: string, excerpt: string, content: string, category: string, author: string, slug: string, published: boolean): Promise<void>;
    deleteBlogPost(slug: string): Promise<void>;
    deleteCaseStudy(title: string): Promise<void>;
    deletePortfolioProject(title: string): Promise<void>;
    deleteTestimonial(clientName: string): Promise<void>;
    getAllBlogPosts(): Promise<Array<BlogPost>>;
    getAllCareerApplications(): Promise<Array<CareerApplication>>;
    getAllCaseStudies(): Promise<Array<CaseStudy>>;
    getAllContactInquiries(): Promise<Array<ContactInquiry>>;
    getAllPortfolioProjects(): Promise<Array<PortfolioProject>>;
    getAllTestimonials(): Promise<Array<Testimonial>>;
    getBlogPost(slug: string): Promise<BlogPost>;
    getPublishedBlogPosts(): Promise<Array<BlogPost>>;
    submitCareerApplication(name: string, email: string, phone: string, position: string, message: string): Promise<void>;
    submitContactInquiry(name: string, email: string, phone: string, service: string, message: string): Promise<void>;
    updateBlogPost(slug: string, title: string, excerpt: string, content: string, category: string, author: string, published: boolean): Promise<void>;
}
