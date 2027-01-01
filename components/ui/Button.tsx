import type { ComponentProps, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline";

/** Coloured from the floor it stands on. */
export function buttonClasses({ variant = "solid", className }: { variant?: Variant; className?: string } = {}) {
  return cn(
    "inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full border-2 border-text px-7 py-2.5 text-base leading-tight font-medium transition-colors duration-200 disabled:opacity-60",
    variant === "solid" ? "bg-text text-floor hover:bg-floor hover:text-text" : "text-text hover:bg-text hover:text-floor",
    className,
  );
}

type ButtonLinkProps = {
  href: string;
  variant?: Variant;
  className?: string;
  children: ReactNode;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
} & Omit<ComponentProps<"a">, "href" | "className" | "children">;

export function ButtonLink({ href, variant, className, children, external, ...rest }: ButtonLinkProps) {
  const classes = buttonClasses({ variant, className });
  if (href.startsWith("#")) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
