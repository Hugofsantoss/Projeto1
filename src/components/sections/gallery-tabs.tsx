"use client";

import { useState } from "react";
import { Gallery } from "@/components/ui/gallery";
import type { HotelImage } from "@/content/images";
import { cn } from "@/lib/utils";

export interface GalleryCategory {
  key: string;
  label: string;
  items: HotelImage[];
}

export function GalleryTabs({ categories }: { categories: GalleryCategory[] }) {
  const [active, setActive] = useState(categories[0]?.key);
  const current = categories.find((c) => c.key === active) ?? categories[0];

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Categorias da galeria">
        {categories.map((cat) => (
          <button
            key={cat.key}
            role="tab"
            type="button"
            aria-selected={active === cat.key}
            onClick={() => setActive(cat.key)}
            className={cn(
              "rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-200",
              active === cat.key
                ? "border-brand-700 bg-brand-700 text-stone-50"
                : "border-stone-300 text-stone-700 hover:border-brand-600 hover:text-brand-700"
            )}
          >
            {cat.label}
            <span className={cn("ml-1.5 text-xs", active === cat.key ? "text-stone-100" : "text-stone-600")}>
              ({cat.items.length})
            </span>
          </button>
        ))}
      </div>
      {current ? <Gallery items={current.items} /> : null}
    </div>
  );
}
