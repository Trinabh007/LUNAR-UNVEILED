"use client"

import Image from "next/image"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export function StageTabs() {
  return (
    <Tabs defaultValue="raw" className="w-full">
      <TabsList className="grid w-full grid-cols-4">
        <TabsTrigger value="raw">RAW</TabsTrigger>
        <TabsTrigger value="clahe">CLAHE</TabsTrigger>
        <TabsTrigger value="ai">AI Recon</TabsTrigger>
        <TabsTrigger value="sr">Super-Res</TabsTrigger>
      </TabsList>
      <TabsContent value="raw">
        <Image
          src="/raw-lunar-surface.jpg"
          alt="RAW lunar surface"
          width={1600}
          height={800}
          className="h-[240px] w-full rounded-md border border-border bg-card object-cover md:h-[400px]"
        />
      </TabsContent>
      <TabsContent value="clahe">
        <Image
          src="/clahe-enhanced-lunar-surface.jpg"
          alt="CLAHE lunar surface"
          width={1600}
          height={800}
          className="h-[240px] w-full rounded-md border border-border bg-card object-cover md:h-[400px]"
        />
      </TabsContent>
      <TabsContent value="ai">
        <Image
          src="/ai-reconstructed-lunar-surface.jpg"
          alt="AI reconstructed lunar surface"
          width={1600}
          height={800}
          className="h-[240px] w-full rounded-md border border-border bg-card object-cover md:h-[400px]"
        />
      </TabsContent>
      <TabsContent value="sr">
        <Image
          src="/super-resolution-lunar-surface.jpg"
          alt="Super-resolution lunar surface"
          width={1600}
          height={800}
          className="h-[240px] w-full rounded-md border border-border bg-card object-cover md:h-[400px]"
        />
      </TabsContent>
    </Tabs>
  )
}
