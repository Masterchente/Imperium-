import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://demo.supabase.co'
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'demo-key'

if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
  console.warn('⚠️ SUPABASE_URL not configured, using demo mode')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
