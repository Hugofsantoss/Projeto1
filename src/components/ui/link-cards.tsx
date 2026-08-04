import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import type { HotelImage } from "@/content/images";
import { cn } from "@/lib/utils";

export interface LinkCardItem {
  title: string;
  description: string;
  cta: string;
  href: string;
  image?: HotelImage;
}

export function LinkCards({ items, className }: { items: LinkCardItem[]; className?: string }) {
  return (
    <ul className={cn("grid gap-6 md:grid-cols-3", className)}>
      {items.map((item, i) => (
        <Reveal as="li" key={item.title} delay={i * 0.08}>
          <Link
            href={item.href}
            className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl shadow-soft"
          >
            {item.image ? (
              <Image
                src={item.image.src}
                alt={item.image.alt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            ) : (
              <div className="absolute inset-0 bg-brand-800" />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/10 to-transparent" />
            <div className="relative z-10 p-7">
              <h3 className="font-display text-2xl text-stone-50">{item.title}</h3>
              <p className="pretty mt-2 text-sm text-stone-200">{item.description}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-amber-300 transition-transform duration-300 group-hover:translate-x-1">
                {item.cta}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </div>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}
