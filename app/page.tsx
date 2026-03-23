import { StarfieldCanvas } from "@/components/lunar/starfield-canvas"
import { BeforeAfterSlider } from "@/components/lunar/before-after-slider"
import { StageTabs } from "@/components/lunar/stage-tabs"
import { MetricsPanel } from "@/components/lunar/metrics-panel"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <main className="relative min-h-dvh">
      <StarfieldCanvas />

      {/* Header - frosted glass */}
      <header className="sticky top-0 z-10 border-b border-border/60 bg-background/40 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="size-2 rounded-full bg-primary shadow-[0_0_16px_var(--color-primary)]" aria-hidden="true" />
            <h1 className="text-pretty text-lg font-medium md:text-xl">
              <span className="text-primary">Lunar</span> Unveiled
            </h1>
          </div>
          <div className="text-xs text-muted-foreground">Mission Control UI</div>
        </div>
      </header>

      {/* Content grid */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-6 px-4 py-6 md:grid-cols-3">
        {/* Left controls */}
        <div className="md:col-span-1 space-y-6">
          <Card className="border border-border/70 bg-card/60 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-sm">Comparison Controls</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="left">Left Image</Label>
                  <Select defaultValue="raw">
                    <SelectTrigger id="left" className="bg-background/70">
                      <SelectValue placeholder="Select stage" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="raw">RAW Data</SelectItem>
                      <SelectItem value="clahe">CLAHE Enhancement</SelectItem>
                      <SelectItem value="ai">AI Reconstruction</SelectItem>
                      <SelectItem value="sr">Super-Resolution</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="right">Right Image</Label>
                  <Select defaultValue="sr">
                    <SelectTrigger id="right" className="bg-background/70">
                      <SelectValue placeholder="Select stage" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="raw">RAW Data</SelectItem>
                      <SelectItem value="clahe">CLAHE Enhancement</SelectItem>
                      <SelectItem value="ai">AI Reconstruction</SelectItem>
                      <SelectItem value="sr">Super-Resolution</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Drag the slider to reveal differences across processing stages.
              </p>
            </CardContent>
          </Card>

          <Card className="border border-border/70 bg-card/60 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-sm">Mission Notes</CardTitle>
            </CardHeader>
            <CardContent>
              <Accordion type="single" collapsible className="w-full">
                <AccordionItem value="story">
                  <AccordionTrigger>Story</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    We transform noisy lunar imagery through a transparent pipeline: RAW capture → CLAHE contrast boost
                    → AI Reconstruction → Super-Resolution. The result is a crisp, high-fidelity view suitable for
                    scientific review.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="stack">
                  <AccordionTrigger>Tech Stack</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    Next.js, Tailwind (tokens), shadcn/ui, custom canvas starfield, and a modular image pipeline for
                    stage visualization.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </CardContent>
          </Card>

          <MetricsPanel />

          <div className="flex items-center gap-3">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">Download</Button>
            <Button variant="outline" className="border-accent/40 text-accent hover:bg-accent/10 bg-transparent">
              Share
            </Button>
          </div>
        </div>

        {/* Right visualizer */}
        <div className="md:col-span-2 space-y-6">
          {/* Comparison */}
          {/* Note: For demo wiring, the slider below uses RAW vs Super-Res. Hook these to the selects if needed later. */}
          <BeforeAfterSlider leftStage="raw" rightStage="sr" />

          {/* Stage tabs */}
          <Card className="border border-border/70 bg-card/60 backdrop-blur">
            <CardHeader>
              <CardTitle className="text-sm">Processing Stages</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <StageTabs />
              <Separator />
              <p className="text-xs text-muted-foreground">
                Use tabs to explore each step. The comparison slider highlights overall improvements.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/60 bg-background/40 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 text-xs text-muted-foreground">
          <span>Team: Lunar Unveiled</span>
          <span>{new Date().toLocaleString()}</span>
        </div>
      </footer>
    </main>
  )
}
