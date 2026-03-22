import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://srvfdxmmwewbyefybzlg.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_UbpAAu0wsxr605F6Id0kqQ_RvqQfw1T';

export const isSupabaseConfigured = true; // Set to true since we have defaults now

// Provide dummy values if missing to prevent crash during initialization, 
// but we'll use isSupabaseConfigured to handle UI state.
const placeholderUrl = 'https://placeholder.supabase.co';
const placeholderKey = 'placeholder';

export const supabase = createClient(
  supabaseUrl || placeholderUrl, 
  supabaseAnonKey || placeholderKey
);
