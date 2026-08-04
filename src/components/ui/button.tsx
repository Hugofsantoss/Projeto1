import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-medium tracking-tight transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:pointer-events-none disabled:opacity-45";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-700 text-stone-50 shadow-soft hover:bg-brand-600 active:bg-brand-800 disabled:bg-stone-300",
  secondary:
    "border border-stone-300 bg-transparent text-stone-800 hover:border-brand-600 hover:text-brand-700 active:bg-stone-100",
  ghost: "text-stone-800 hover:text-brand-700 px-0",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

interface CommonProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  icon?: ReactNode;
}

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof CommonProps> & {
    href?: undefined;
  };

type ButtonAsLink = CommonProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof CommonProps> & {
    href: string;
    external?: boolean;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

export function Button(props: ButtonProps) {
  // Isolar as props "de estilo" (variant/size/className/...) do restante é o
  // que garante que apenas atributos HTML válidos sejam espalhados no
  // elemento final — e que `classes` (já calculado com o className do
  // chamador) nunca seja sobrescrito por um `{...rest}` posterior.
  const { variant = "primary", size = "md", children, className, icon, ...restProps } = props;
  const classes = cn(base, variant !== "ghost" && sizes[size], variant === "ghost" && "text-sm", variants[variant], className);

  if ("href" in restProps && restProps.href) {
    const { href, external, ...anchorRest } = restProps as { href: string; external?: boolean } & AnchorHTMLAttributes<HTMLAnchorElement>;
    if (external || href.startsWith("http") || href.startsWith("tel:") || href.startsWith("mailto:")) {
      return (
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={classes}
          {...anchorRest}
        >
          {children}
          {icon}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...anchorRest}>
        {children}
        {icon}
      </Link>
    );
  }

  return (
    <button className={classes} {...(restProps as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
      {icon}
    </button>
  );
}
