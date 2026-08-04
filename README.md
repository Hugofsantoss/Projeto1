# Hotel Serra do Gandarela — site institucional

Site institucional do Hotel Serra do Gandarela (Rio Acima, MG), reconstruído do zero em Next.js.
Layout, design system, arquitetura de componentes e código são inéditos — o site anterior
(hotelserradogandarela.com.br) serviu apenas como **fonte de conteúdo, imagens e informações**.

## Stack

- **Next.js 16** (App Router, Turbopack) + **TypeScript**
- **Tailwind CSS v4** (tokens de design definidos em `src/app/globals.css` via `@theme`)
- **Framer Motion** — microinterações e revelações de scroll
- **GSAP + ScrollTrigger** — parallax sutil nos heróis das páginas
- **Lenis** — smooth scroll global

## Estrutura

```
src/
  app/                    Rotas (App Router) — uma pasta por página
  components/
    layout/                Navbar, Footer, WhatsAppButton
    providers/              SmoothScrollProvider (Lenis)
    sections/                Blocos de página compostos (hero da home, CTA, etc.)
    ui/                       Primitivos reutilizáveis (Button, Container, Gallery, ...)
  content/
    site.ts                  Dados institucionais: contato, navegação, redes sociais
    images.ts + images.json  Manifesto das imagens reais, organizado por categoria
    pages/                    Conteúdo textual de cada página (copy real, revisado)
  lib/                       Utilitários (cn, variantes de motion, structured data)
public/images/               Fotos reais do hotel, organizadas por categoria
```

Todo o conteúdo textual e fotográfico em `src/content/` e `public/images/` vem do site
oficial do hotel — reescrito apenas onde havia erro de conteúdo (ex.: um "XX pessoas"
não preenchido na página de eventos original).

## Rodando localmente

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run lint     # ESLint
```

## Reservas

O motor de reservas oficial do hotel (Omnibees) é externo. A página `/reservas` oferece um
seletor de datas/hóspedes que direciona para o WhatsApp de reservas ou para o motor oficial —
não há processamento de pagamento neste repositório.
