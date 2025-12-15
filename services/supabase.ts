

import { createClient } from '@supabase/supabase-js';

// Configuration
// Keys are checked in this order:
// 1. Environment variables (process.env) - Secure, production way
// 2. LocalStorage - Convenient for demos/previews without redeploying
// 3. Hardcoded defaults - Removed to force clean "Demo Mode" if not configured
const getEnv = (key: string) => {
    // Check process.env
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
        return process.env[key];
    }
    // Check localStorage (client-side only)
    if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(key);
    }
    return '';
};

// Default credentials for deployment
// Left empty to ensure the app starts in Mock Data mode by default
const DEFAULT_URL = '';
const DEFAULT_KEY = '';

const supabaseUrl = getEnv('SUPABASE_URL') || DEFAULT_URL;
const supabaseKey = getEnv('SUPABASE_KEY') || DEFAULT_KEY;

// Only create the client if keys are present. 
// This prevents the app from crashing immediately if config is missing, allowing for a graceful error message in the UI.
export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

export const isSupabaseConfigured = () => {
  return !!supabase;
};

// Helper to save keys from the UI
export const saveSupabaseConfig = (url: string, key: string) => {
    if (typeof window !== 'undefined') {
        window.localStorage.setItem('SUPABASE_URL', url);
        window.localStorage.setItem('SUPABASE_KEY', key);
        window.location.reload();
    }
};

// Helper to clear keys
export const clearSupabaseConfig = () => {
    if (typeof window !== 'undefined') {
        window.localStorage.removeItem('SUPABASE_URL');
        window.localStorage.removeItem('SUPABASE_KEY');
        window.location.reload();
    }
};
