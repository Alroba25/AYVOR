import React from "react";

interface AyvorLogoProps {
  variant?: "full" | "mark" | "descriptor";
  theme?: "auto" | "dark" | "light";
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export function AyvorMark({
  className = "h-9 w-auto",
}: {
  className?: string;
  theme?: "dark" | "light";
}) {
  return (
    <img
      src="/brand/ayvor-mark.png"
      alt="AYVOR emblem"
      className={`select-none object-contain ${className}`}
      draggable={false}
    />
  );
}

export function AyvorLogo({
  variant = "full",
  theme = "auto",
  className = "",
  size = "md",
}: AyvorLogoProps) {
  const heightClasses = {
    sm: "h-9 sm:h-10",
    md: "h-12 sm:h-14",
    lg: "h-16 sm:h-20",
    xl: "h-20 sm:h-24",
  };

  const markHeights = {
    sm: "h-7 sm:h-8",
    md: "h-10",
    lg: "h-14",
    xl: "h-16 sm:h-20",
  };

  if (variant === "mark") {
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src="/brand/ayvor-mark.png"
          alt="AYVOR"
          className={`${markHeights[size]} w-auto object-contain`}
          draggable={false}
        />
      </span>
    );
  }

  if (theme === "light") {
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src="/brand/ayvor-logo-light.png"
          alt="AYVOR — Technology & AI"
          className={`${heightClasses[size]} w-auto object-contain`}
          draggable={false}
        />
      </span>
    );
  }

  if (theme === "dark") {
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <img
          src="/brand/ayvor-logo-dark.png"
          alt="AYVOR — Technology & AI"
          className={`${heightClasses[size]} w-auto object-contain`}
          draggable={false}
        />
      </span>
    );
  }

  // Auto mode: switches cleanly between official transparent dark-text logo (Ivory) and light-text logo (Obsidian Dark)
  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src="/brand/ayvor-logo-dark.png"
        alt="AYVOR — Technology & AI"
        className={`${heightClasses[size]} w-auto object-contain dark:hidden`}
        draggable={false}
      />
      <img
        src="/brand/ayvor-logo-light.png"
        alt="AYVOR — Technology & AI"
        className={`hidden ${heightClasses[size]} w-auto object-contain dark:block`}
        draggable={false}
      />
    </span>
  );
}
