import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link } from "@tanstack/react-router";
import { ArrowRight, CheckCircle } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { PageHero } from "../components/shared/PageHero";
import { usePortfolioProjects } from "../hooks/useQueries";

const categories = [
  "All",
  "Software",
  "Website",
  "Mobile",
  "eCommerce",
  "Branding",
];

export function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const { data: projects = [] } = usePortfolioProjects();

  const filtered =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      <PageHero
        badge="Our Portfolio"
        title="150+ Projects."
        titleHighlight="Real Results."
        description="A selection of projects we've built for clients across India and the Gulf. Real challenges, custom solutions, measurable outcomes."
        breadcrumbs={[{ label: "Portfolio" }]}
      />

      <section
        className="py-20 lg:py-28 section-divider"
        style={{ background: "oklch(0.09 0.005 260)" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter tabs */}
          <div className="flex justify-center mb-10">
            <Tabs value={activeCategory} onValueChange={setActiveCategory}>
              <TabsList className="bg-surface-2 border border-border p-1 h-auto flex flex-wrap justify-center gap-1 rounded-full">
                {categories.map((cat) => (
                  <TabsTrigger
                    key={cat}
                    value={cat}
                    data-ocid="portfolio.tab"
                    className="data-[state=active]:bg-brand-violet data-[state=active]:text-white rounded-full font-medium text-sm text-foreground/70"
                  >
                    {cat}
                  </TabsTrigger>
                ))}
              </TabsList>
            </Tabs>
          </div>

          {/* Projects grid */}
          <AnimatePresence mode="wait">
            {filtered.length > 0 ? (
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
              >
                {filtered.map((project, i) => (
                  <motion.div
                    key={project.title}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="stripe-card bg-card group p-6 flex flex-col"
                    data-ocid={`portfolio.item.${i + 1}`}
                  >
                    {/* Category badge */}
                    <div className="flex items-center justify-between mb-4">
                      <Badge
                        variant="secondary"
                        className="text-xs bg-surface-3 text-muted-foreground border-0 rounded-full"
                      >
                        {project.category}
                      </Badge>
                      {project.featured && (
                        <Badge className="text-xs bg-brand-orange/10 text-brand-orange border-brand-orange/20 rounded-full">
                          Featured
                        </Badge>
                      )}
                    </div>

                    <h3
                      className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-brand-violet transition-colors"
                      style={{ letterSpacing: "-0.018em" }}
                    >
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4 flex-1">
                      {project.shortDescription}
                    </p>

                    {/* Client */}
                    <p className="text-xs text-muted-foreground mb-3">
                      Client:{" "}
                      <span className="text-foreground/70">
                        {project.client}
                      </span>
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {project.technologies.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-full text-xs bg-surface-3 border border-border text-muted-foreground"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Result */}
                    {project.results && (
                      <div className="flex items-start gap-2 pt-3 border-t border-border">
                        <CheckCircle className="w-3.5 h-3.5 text-brand-green mt-0.5 flex-shrink-0" />
                        <p className="text-xs text-brand-green leading-relaxed line-clamp-2">
                          {project.results}
                        </p>
                      </div>
                    )}
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
                data-ocid="portfolio.empty_state"
              >
                <p className="text-muted-foreground">
                  No projects in this category yet.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 relative overflow-hidden noise-overlay gradient-mesh-animated"
        style={{ isolation: "isolate" }}
      >
        <div
          className="container mx-auto px-4 sm:px-6 lg:px-8 text-center relative"
          style={{ zIndex: 2 }}
        >
          <h2
            className="font-display text-2xl font-extrabold text-white mb-3"
            style={{ letterSpacing: "-0.022em" }}
          >
            Want to Be Our Next Success Story?
          </h2>
          <p
            className="mb-6 max-w-md mx-auto text-sm"
            style={{ color: "oklch(0.45 0.01 260)" }}
          >
            Let's discuss your project and what results you want to achieve.
          </p>
          <Button
            asChild
            className="bg-card text-foreground font-semibold rounded-full px-8 hover:bg-card/90 transition-colors"
            data-ocid="portfolio.cta.primary_button"
          >
            <Link to="/contact">
              Start a Project <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
