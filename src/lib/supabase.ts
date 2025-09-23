import { createClient } from '@supabase/supabase-js'

// TODO: Replace with actual Supabase URL and anon key from your project settings
const supabaseUrl = 'https://your-project.supabase.co'
const supabaseAnonKey = 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)