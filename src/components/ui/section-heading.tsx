import type * as React from "react"
import { cn } from "@/lib/utils"

interface SectionHeadingProps {
  eyebrow?: string
  heading: string
  description?: string
  /** 追加在同一描述段落内的内容（如产品内链句） */
  descriptionExtra?: React.ReactNode
  className?: string
  align?: "left" | "center"
}

export function SectionHeading({
  eyebrow,
  heading,
  description,
  descriptionExtra,
  className,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <span className="block text-xs font-medium uppercase tracking-[0.2em] text-primary mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl leading-[1.1]">
        {heading}
      </h2>
      {(description || descriptionExtra) && (
        <p className="mt-5 text-base text-white/50 leading-relaxed max-w-2xl mx-auto">
          {description}
          {description ? " " : null}
          {descriptionExtra}
        </p>
      )}
    </div>
  )
}
