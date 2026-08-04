import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  tone = "dark",
  className,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      {eyebrow ? (
        <p
          className={cn(
            "mb-3 text-xs font-semibold uppercase tracking-[0.14em]",
            tone === "dark" ? "text-brand-600" : "text-brand-300"
          )}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={cn(
          "font-display balance text-3xl leading-tight tracking-tight md:text-4xl",
          tone === "dark" ? "text-stone-900" : "text-stone-50"
        )}
      >
        {title}
      </h2>
      {subtitle ? (
        <p className={cn("pretty mt-4 text-base leading-relaxed md:text-lg", tone === "dark" ? "text-stone-600" : "text-stone-200")}>
          {subtitle}
        </p>
      ) : null}
    </Reveal>
  );
}
