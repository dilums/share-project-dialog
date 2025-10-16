"use client"

import { useState } from "react"
import { ShareProjectModal } from "./share-project-modal"
import { Button } from "@/components/ui/button"

export default function Home() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-secondary/30 to-background p-4">
      <div className="text-center space-y-6">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight text-balance">Share Your Project</h1>
          <p className="text-muted-foreground text-lg">Experience smooth animations and delightful interactions</p>
        </div>
        <Button
          size="lg"
          onClick={() => setIsOpen(true)}
          className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          Open Share Modal
        </Button>
      </div>

      <ShareProjectModal open={isOpen} onOpenChange={setIsOpen} />
    </main>
  )
}
