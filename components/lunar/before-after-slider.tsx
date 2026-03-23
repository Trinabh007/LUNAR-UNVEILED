"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { Slider } from "@/components/ui/slider"
import { Magnifier } from "./magnifier"

type StageKey = "raw" | "clahe" | "ai" | "sr"

const STAGE_LABEL: Record<StageKey, string> = {
  raw: "RAW Data",
  clahe: "CLAHE Enhancement",
  ai: "AI Reconstruction",
  sr: "Super-Resolution",
}

export type BeforeAfterProps = {
  leftStage: StageKey
  rightStage: StageKey
}

export function BeforeAfterSlider({ leftStage, rightStage }: BeforeAfterProps) {
  const [value, setValue] = useState<number>(50)

  const leftUrl = useMemo(() => {
    switch (leftStage) {
      case "raw":
        return "/raw-lunar-surface.jpg"
      case "clahe":
        return "/clahe-enhanced-lunar-surface.jpg"
      case "ai":
        return "/ai-reconstructed-lunar-surface.jpg"
      case "sr":
        return "/super-resolution-lunar-surface.jpg"
    }
  }, [leftStage])

  const rightUrl = useMemo(() => {
    switch (rightStage) {
      case "raw":
        return "/raw-lunar-surface.jpg"
      case "clahe":
        return "/clahe-enhanced-lunar-surface.jpg"
      case "ai":
        return "/ai-reconstructed-lunar-surface.jpg"
      case "sr":
        return "/super-resolution-lunar-surface.jpg"
    }
  }, [rightStage])

  return (
    <div className="space-y-3">
      <div className="relative rounded-lg border border-border bg-card/40 backdrop-blur-md overflow-hidden">
        {/* left (base) */}
        <Image
          src={leftUrl || "/placeholder.svg"}
          alt={`${STAGE_LABEL[leftStage]} image`}
          width={1600}
          height={1040}
          className="h-[360px] w-full object-cover md:h-[520px]"
          priority
        />

        {/* right (revealed) */}
        <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}>
          <Image
            src={rightUrl || "/placeholder.svg"}
            alt={`${STAGE_LABEL[rightStage]} image`}
            width={1600}
            height={1040}
            className="h-[360px] w-full object-cover md:h-[520px]"
            priority
          />
        </div>

        {/* handle */}
        <div
          className="pointer-events-none absolute top-0 bottom-0"
          style={{ left: `${value}%`, transform: "translateX(-50%)" }}
          aria-hidden="true"
        >
          <div className="h-full w-px bg-primary/80 shadow-[0_0_16px_var(--color-primary)]" />
          <div className="absolute top-1/2 -translate-y-1/2 -left-3 right-0 flex items-center justify-center">
            <div className="rounded-md border border-border bg-background/70 px-2 py-1 text-xs text-muted-foreground backdrop-blur">
              Drag
            </div>
          </div>
        </div>

        {/* magnifier overlays on the top image */}
        <div className="absolute inset-0">
          <Magnifier imageUrl={rightUrl} className="h-full w-full" />
        </div>
      </div>

      <div className="px-2">
        <Slider
          aria-label="Reveal slider"
          value={[value]}
          onValueChange={(v) => setValue(v[0] ?? 50)}
          className="w-full"
        />
      </div>
    </div>
  )
}
