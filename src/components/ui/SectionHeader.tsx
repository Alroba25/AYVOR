import React from "react";

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  headline: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  headline,
  description,
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const alignClasses =
    align === "center" ? "mx-auto text-center items-center" : "items-start";

  return (
    <div className={`flex flex-col ${alignClasses} ${className}`}>
      <div className="inline-flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.22em] text-terracotta">
        <span
          className="inline-block h-2 w-2 animate-pulse rounded-full bg-terracotta shadow-[0_0_10px_rgba(201,106,68,0.8)]"
          aria-hidden="true"
        />
        <span>
          {index ? `${index} // ` : ""}
          {eyebrow}
        </span>
      </div>
      <h2 className="mt-4 font-serif text-3xl leading-[1.08] tracking-[-0.02em] text-charcoal sm:text-5xl lg:text-[3.35rem]">
        {headline}
      </h2>
      {description && (
        <p
          className={`mt-5 text-base leading-relaxed text-charcoal-muted sm:text-lg ${
            align === "center" ? "max-w-2xl" : "max-w-xl"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
