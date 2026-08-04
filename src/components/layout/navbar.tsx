"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { primaryNav, site } from "@/content/site";
import { logo } from "@/content/images";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Fecha o menu mobile ao mudar de rota. Ajuste de estado durante a
  // renderização (em vez de useEffect) evita um ciclo extra de render —
  // ver "You Might Not Need an Effect" na documentação do React.
  const [previousPathname, setPreviousPathname] = useState(pathname);
  if (pathname !== previousPathname) {
    setPreviousPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-300",
        solid ? "bg-stone-50/95 shadow-soft backdrop-blur" : "bg-transparent"
      )}
    >
      <nav className="mx-auto flex h-20 w-full max-w-[1440px] items-center justify-between px-6 md:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} — página inicial`}>
          <Image
            src={logo.src}
            alt={site.name}
            width={40}
            height={26}
            className="h-7 w-auto md:h-8"
            priority
          />
          <span
            className={cn(
              "font-display text-sm font-medium leading-tight tracking-tight md:text-base",
              solid ? "text-stone-900" : "text-stone-50"
            )}
          >
            Serra do Gandarela
          </span>
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {primaryNav.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    "relative text-sm font-medium transition-colors duration-200",
                    solid ? "text-stone-700 hover:text-brand-700" : "text-stone-50/90 hover:text-stone-50",
                    active && (solid ? "text-brand-700" : "text-stone-50")
                  )}
                >
                  {item.label}
                  {active ? (
                    <span
                      className={cn(
                        "absolute -bottom-1.5 left-0 h-px w-full",
                        solid ? "bg-brand-700" : "bg-stone-50"
                      )}
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="hidden lg:block">
          <Button href="/reservas" size="sm">
            Reservas
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          className={cn(
            "relative z-50 flex h-11 w-11 items-center justify-center rounded-full lg:hidden",
            solid ? "text-stone-900" : "text-stone-50"
          )}
        >
          <span className="relative block h-4 w-5">
            <span
              className={cn(
                "absolute left-0 top-0 h-px w-5 bg-current transition-transform duration-200",
                open && "translate-y-[7px] rotate-45"
              )}
            />
            <span
              className={cn("absolute left-0 top-[7px] h-px w-5 bg-current transition-opacity duration-200", open && "opacity-0")}
            />
            <span
              className={cn(
                "absolute left-0 top-[14px] h-px w-5 bg-current transition-transform duration-200",
                open && "-translate-y-[7px] -rotate-45"
              )}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-stone-200 bg-stone-50 px-6 pb-8 pt-4 lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {primaryNav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block rounded-lg px-3 py-3 text-base font-medium text-stone-800 hover:bg-stone-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Button href="/reservas" className="mt-4 w-full">
              Reservas
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
