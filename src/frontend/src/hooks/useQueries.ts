import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  BlogPost,
  CaseStudy,
  PortfolioProject,
  Testimonial,
} from "../backend.d";
import {
  staticBlogPosts,
  staticCaseStudies,
  staticPortfolioProjects,
  staticTestimonials,
} from "../data/staticData";
import { useActor } from "./useActor";

// Blog Posts
export function usePublishedBlogPosts() {
  const { actor, isFetching } = useActor();
  return useQuery<BlogPost[]>({
    queryKey: ["blogPosts"],
    queryFn: async () => {
      if (!actor) return staticBlogPosts;
      try {
        const posts = await actor.getPublishedBlogPosts();
        return posts.length > 0 ? posts : staticBlogPosts;
      } catch {
        return staticBlogPosts;
      }
    },
    enabled: !isFetching,
    placeholderData: staticBlogPosts,
  });
}

// Portfolio Projects
export function usePortfolioProjects() {
  const { actor, isFetching } = useActor();
  return useQuery<PortfolioProject[]>({
    queryKey: ["portfolioProjects"],
    queryFn: async () => {
      if (!actor) return staticPortfolioProjects;
      try {
        const projects = await actor.getAllPortfolioProjects();
        return projects.length > 0 ? projects : staticPortfolioProjects;
      } catch {
        return staticPortfolioProjects;
      }
    },
    enabled: !isFetching,
    placeholderData: staticPortfolioProjects,
  });
}

// Testimonials
export function useTestimonials() {
  const { actor, isFetching } = useActor();
  return useQuery<Testimonial[]>({
    queryKey: ["testimonials"],
    queryFn: async () => {
      if (!actor) return staticTestimonials;
      try {
        const testimonials = await actor.getAllTestimonials();
        return testimonials.length > 0 ? testimonials : staticTestimonials;
      } catch {
        return staticTestimonials;
      }
    },
    enabled: !isFetching,
    placeholderData: staticTestimonials,
  });
}

// Case Studies
export function useCaseStudies() {
  const { actor, isFetching } = useActor();
  return useQuery<CaseStudy[]>({
    queryKey: ["caseStudies"],
    queryFn: async () => {
      if (!actor) return staticCaseStudies;
      try {
        const studies = await actor.getAllCaseStudies();
        return studies.length > 0 ? studies : staticCaseStudies;
      } catch {
        return staticCaseStudies;
      }
    },
    enabled: !isFetching,
    placeholderData: staticCaseStudies,
  });
}

// Submit Contact Inquiry
export function useSubmitContact() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      phone: string;
      service: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactInquiry(
        data.name,
        data.email,
        data.phone,
        data.service,
        data.message,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["contactInquiries"] });
    },
  });
}

// Submit Career Application
export function useSubmitCareerApplication() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      email: string;
      phone: string;
      position: string;
      message: string;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitCareerApplication(
        data.name,
        data.email,
        data.phone,
        data.position,
        data.message,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["careerApplications"] });
    },
  });
}
