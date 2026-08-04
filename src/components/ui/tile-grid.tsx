import Image from "next/image";
import { Reveal } from "@/components/ui/reveal";
import type { HotelImage } from "@/content/images";

export interface Tile {
  label: string;
  image?: HotelImage;
}

export function TileGrid({ tiles }: { tiles: Tile[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:grid-cols-6">
      {tiles.map((tile, i) => (
        <Reveal as="li" key={tile.label} delay={(i % 6) * 0.05} className="group relative aspect-square overflow-hidden rounded-xl">
          {tile.image ? (
            <Image
              src={tile.image.src}
              alt={tile.image.alt}
              fill
              sizes="(min-width: 768px) 16vw, 50vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="absolute inset-0 bg-brand-200" />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/0 to-transparent" />
          <span className="pretty absolute inset-x-0 bottom-0 p-2.5 text-xs font-medium leading-tight text-stone-50 md:text-sm">
            {tile.label}
          </span>
        </Reveal>
      ))}
    </ul>
  );
}
