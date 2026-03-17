import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, Tag, User } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import type { BlogPost } from "../backend.d";
import { PageHero } from "../components/shared/PageHero";
import { usePublishedBlogPosts } from "../hooks/useQueries";

const categories = [
  "All",
  "AI & Automation",
  "Digital Marketing",
  "WhatsApp & Automation",
  "Website & SEO",
  "Mobile Development",
];

function estimateReadTime(content: string): number {
  const words = content.split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

function formatDate(timestamp: bigint): string {
  const date = new Date(Number(timestamp));
  return date.toLocaleDateString("en-IN", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

interface BlogCardProps {
  post: BlogPost;
  index: number;
}

function BlogCard({ post, index }: BlogCardProps) {
  const readTime = estimateReadTime(post.content);
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: Math.min(index * 0.05, 0.3) }}
      className="stripe-card bg-card group p-6 flex flex-col"
      data-ocid={`blog.item.${index + 1}`}
    >
      <div className="flex items-center gap-2 mb-3">
        <Badge
          variant="secondary"
          className="text-xs bg-surface-2 text-muted-foreground border-0 rounded-full"
        >
          <Tag className="w-3 h-3 mr-1" />
          {post.category}
        </Badge>
      </div>
      <h2
        className="font-display font-bold text-lg text-foreground mb-3 group-hover:text-brand-violet transition-colors flex-1 leading-snug"
        style={{ letterSpacing: "-0.018em" }}
      >
        {post.title}
      </h2>
      <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
        {post.excerpt}
      </p>
      <div className="flex items-center gap-4 text-xs text-muted-foreground pt-4 border-t border-border">
        <span className="flex items-center gap-1">
          <User className="w-3 h-3" />
          {post.author}
        </span>
        <span className="flex items-center gap-1">
          <Clock className="w-3 h-3" />
          {readTime} min read
        </span>
        <span className="ml-auto">{formatDate(post.date)}</span>
      </div>
    </motion.article>
  );
}

export function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: posts = [] } = usePublishedBlogPosts();

  const filtered =
    activeCategory === "All"
      ? posts
      : posts.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageHero
        badge="Blog & Insights"
        title="Technology & Growth"
        titleHighlight="Insights"
        description="Practical insights on AI automation, digital marketing, and technology for growing businesses."
        breadcrumbs={[{ label: "Blog" }]}
      />

      <section
        className="py-20 lg:py-28 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category filter */}
          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <Button
                key={cat}
                size="sm"
                variant={activeCategory === cat ? "default" : "outline"}
                onClick={() => setActiveCategory(cat)}
                className={
                  activeCategory === cat
                    ? "text-white font-semibold rounded-full"
                    : "border border-border text-foreground hover:bg-surface-2 rounded-full bg-transparent"
                }
                style={
                  activeCategory === cat
                    ? { background: "oklch(0.89 0.18 95)" }
                    : {}
                }
                data-ocid="blog.tab"
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Posts grid */}
          {filtered.length === 0 ? (
            <div className="text-center py-20" data-ocid="blog.empty_state">
              <p className="text-muted-foreground">
                No posts in this category yet.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filtered.map((post, i) => (
                <BlogCard key={post.slug} post={post} index={i} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
