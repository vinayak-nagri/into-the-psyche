"use client"

import { useEffect } from "react"
import { useBrainStore } from "@/store/useBrainStore"

export default function Home() {
  // Pull our initialization function and loading state from Zustand
  const { initializeStore, isInitializing } = useBrainStore()

  // Fire the ignition switch the moment the app loads
  useEffect(() => {
    initializeStore()
  }, [initializeStore])

  if (isInitializing) {
    return (
      <div className="flex h-screen w-screen items-center justify-center bg-zinc-950">
        <p className="text-zinc-500 animate-pulse">Initializing neural pathways...</p>
      </div>
    )
  }

  return (
    <main className="flex h-screen w-screen overflow-hidden">
      {/* LEFT COLUMN: The Sidebar (We will build this next) */}
      <section className="w-80 border-r border-zinc-800 bg-zinc-900/50 p-6 flex flex-col gap-6 relative z-10">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-white">IntoThePsyche</h1>
          <p className="text-sm text-zinc-400 mt-1">Pharmacological mapping</p>
        </div>
        
        {/* Placeholder for the medicine buttons */}
        <div className="flex-1 rounded border border-dashed border-zinc-700 flex items-center justify-center text-zinc-600 text-sm">
          Sidebar Component Pending
        </div>
      </section>

      {/* RIGHT COLUMN: The Visualizer Canvas */}
      <section className="flex-1 relative flex items-center justify-center bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-900 to-zinc-950">
        {/* Placeholder for the SVG Brain */}
        <div className="rounded border border-dashed border-zinc-700 p-12 text-zinc-600 text-sm">
          Framer Motion Brain Pending
        </div>
      </section>
    </main>
  )
}