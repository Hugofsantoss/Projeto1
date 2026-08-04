import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { coverOf } from "@/content/images";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Página não encontrada",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const image = coverOf("experiencias");

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-20">
      <Image src={image.src} alt="" fill priority sizes="100vw" className="object-cover" aria-hidden="true" />
      <div className="absolute inset-0 bg-stone-950/75" />
      <Container className="relative z-10 max-w-xl text-center">
        <p className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">Erro 404</p>
        <h1 className="font-display balance text-4xl leading-[1.05] tracking-tight text-stone-50 md:text-5xl">
          Essa trilha ainda não existe por aqui
        </h1>
        <p className="pretty mt-5 text-base leading-relaxed text-stone-200 md:text-lg">
          A página que você procura pode ter mudado de endereço. Volte para a home ou explore o hotel a
          partir dali.
        </p>
        <div className="mt-9 flex flex-wrap justify-center gap-4">
          <Button href="/" size="lg">
            Voltar para a home
          </Button>
          <Button href="/galeria" variant="secondary" size="lg" className="border-stone-50/40 text-stone-50 hover:border-stone-50">
            Ver galeria
          </Button>
        </div>
      </Container>
    </section>
  );
}
