import { cn } from "@/lib/utils";
import { motion } from "motion/react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  titleHighlight?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  dark?: boolean;
}

export function SectionHeader({
  badge,
  title,
  titleHighlight,
  description,
  align = "center",
  className,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className,
      )}
    >
      {badge && (
        <div
          className={cn(
            "inline-flex items-center gap-2 mb-4",
            align === "center" && "justify-center w-full",
          )}
        >
          <span className="eyebrow">{badge}</span>
        </div>
      )}
      <h2
        className="font-display font-extrabold text-white leading-tight mb-4"
        style={{
          fontSize: "clamp(1.8rem, 4vw, 3rem)",
          letterSpacing: "-0.028em",
        }}
      >
        {title}
        {titleHighlight && (
          <>
            {" "}
            <span style={{ color: "oklch(0.89 0.18 95)" }}>
              {titleHighlight}
            </span>
          </>
        )}
      </h2>
      {description && (
        <p
          className="text-base leading-relaxed"
          style={{ color: "oklch(0.50 0.01 260)" }}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
