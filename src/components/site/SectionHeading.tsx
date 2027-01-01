import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  children,
  className,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  children?: ReactNode;
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {eyebrow ? <p className="eyebrow mb-4">{eyebrow}</p> : null}
      <Tag className="text-3xl text-primary sm:text-4xl lg:text-5xl">{title}</Tag>
      {children ? <div className="mt-5 text-muted-foreground">{children}</div> : null}
    </div>
  );
}

export function DietMark({ diet }: { diet: "veg" | "nonveg" }) {
  return (
    <span
      className={cn(
        "inline-flex size-4 shrink-0 items-center justify-center border-[1.5px]",
        diet === "veg" ? "border-veg" : "border-nonveg",
      )}
    >
      <span className={cn("size-2 rounded-full", diet === "veg" ? "bg-veg" : "bg-nonveg")} />
      <span className="sr-only">{diet === "veg" ? "Vegetarian" : "Non-vegetarian"}</span>
    </span>
  );
}
