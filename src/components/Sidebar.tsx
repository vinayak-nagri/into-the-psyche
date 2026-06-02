"use client"

import { useBrainStore } from "@/store/useBrainStore"

export default function Sidebar() {
  // 1. Zustand Selectors (We are explicitly subscribing to only what we need)
  const medicines = useBrainStore((state) => state.medicines)
  const activeMedicine = useBrainStore((state) => state.activeMedicine)
  const setActiveMedicine = useBrainStore((state) => state.setActiveMedicine)
  const isInitializing = useBrainStore((state) => state.isInitializing)

  // 2. Loading State Fallback
  if (isInitializing) {
    return (
      <div className="flex-1 rounded border border-dashed border-zinc-700 flex items-center justify-center text-zinc-600 text-sm animate-pulse">
        Fetching clinical data...
      </div>
    )
  }

  // 3. The Active Render
  return (
    <div className="flex flex-col gap-3 mt-6 flex-1 overflow-y-auto pr-2 custom-scrollbar">
      {medicines.map((med) => {
        const isActive = activeMedicine?.id === med.id

        return (
          <button
            key={med.id}
            onClick={() => setActiveMedicine(med.id)}
            className={`
              w-full text-left p-4 rounded-xl border transition-all duration-200
              ${isActive 
                ? "bg-zinc-800 border-indigo-500/50 shadow-[0_0_15px_rgba(99,102,241,0.1)]" 
                : "bg-zinc-900/30 border-zinc-800 hover:bg-zinc-800/50 hover:border-zinc-700"}
            `}
          >
            <h3 className={`font-medium ${isActive ? "text-indigo-400" : "text-slate-200"}`}>
              {med.name}
            </h3>
            <p className="text-xs text-zinc-500 mt-1">{med.classification}</p>
            
            {/* Expand clinical details ONLY if this is the active medication */}
            {isActive && med.description && (
              <div className="mt-3 pt-3 border-t border-zinc-700/50 animate-in fade-in slide-in-from-top-2 duration-300">
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {med.description}
                </p>
                <p className="text-xs text-indigo-500/70 mt-3 font-mono bg-indigo-500/10 inline-block px-2 py-1 rounded">
                  Origin: {med.pathway_origin}
                </p>
              </div>
            )}
          </button>
        )
      })}
    </div>
  )
}