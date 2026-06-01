import { createClient } from '@supabase/supabase-js'

// We use the '!' at the end to tell TypeScript that we guarantee 
// these environment variables exist and will not be null.
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Create and export a single, reusable Supabase client instance
export const supabase = createClient(supabaseUrl, supabaseAnonKey)