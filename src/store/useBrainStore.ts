import { create } from 'zustand'
import { supabase } from '../utils/supabase'

// 1. TypeScript Interfaces (Matching our SQL Schema perfectly)
export interface Medicine {
  id: string
  name: string
  classification: string
  pathway_origin: string
  description: string
}

export interface BrainRegion {
  id: string
  name: string
  description: string
  svg_path_id: string
}

export interface ActiveEffect {
  region_id: string
  clinical_effect: string
  effect_type: 'stimulates' | 'inhibits'
}

// 2. The Zustand Store Blueprint
interface BrainState {
  // Data State
  medicines: Medicine[]
  brainRegions: BrainRegion[]
  activeMedicine: Medicine | null
  activeEffects: ActiveEffect[]
  activeRegions: string[]
  
  // UI State
  isInitializing: boolean
  isFetchingEffects: boolean
  
  // Actions
  initializeStore: () => Promise<void>
  setActiveMedicine: (medicineId: string) => Promise<void>
  setActiveRegions: (regions: string[]) => void
}

// 3. The Actual Store Implementation
export const useBrainStore = create<BrainState>((set, get) => ({
  medicines: [],
  brainRegions: [],
  activeMedicine: null,
  activeEffects: [],
  activeRegions: [],
  isInitializing: true,
  isFetchingEffects: false,

  // Called once when the app loads to grab our dictionaries
  initializeStore: async () => {
    set({ isInitializing: true })
    
    // Fetch both tables in parallel for maximum speed
    const [medicinesResponse, regionsResponse] = await Promise.all([
      supabase.from('medicines').select('*'),
      supabase.from('brain_regions').select('*')
    ])

    if (medicinesResponse.error) console.error("Medicines Error:", medicinesResponse.error)
    if (regionsResponse.error) console.error("Regions Error:", regionsResponse.error)

    set({ 
      medicines: medicinesResponse.data || [],
      brainRegions: regionsResponse.data || [],
      isInitializing: false 
    })
  },

  // Called whenever the user clicks a medicine button in the sidebar
  setActiveMedicine: async (medicineId: string) => {
    const { medicines } = get()
    const selected = medicines.find(m => m.id === medicineId) || null
    
    set({ activeMedicine: selected, isFetchingEffects: true })

    if (!selected) {
      set({ activeEffects: [], isFetchingEffects: false })
      return
    }

    // Fetch only the specific pivot data for this medicine
    const { data, error } = await supabase
      .from('medicines_regions')
      .select('region_id, clinical_effect, effect_type')
      .eq('medicine_id', medicineId)

    if (error) console.error("Pivot Table Error:", error)

    set({ 
      activeEffects: (data as ActiveEffect[]) || [], 
      isFetchingEffects: false 
    })
  },
  
  setActiveRegions: (regions) => set({ activeRegions: regions }),
}))