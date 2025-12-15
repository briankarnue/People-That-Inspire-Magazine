
import { createClient } from '@supabase/supabase-js';

// Configuration
// Keys are checked in this order:
// 1. Environment variables (process.env) - Secure, production way
// 2. LocalStorage - Convenient for demos/previews without redeploying
// 3. Hardcoded defaults - For immediate deployment/demo access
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
const DEFAULT_URL = 'https://zppzieemfrmllslkxjrm.supabase.co';
const DEFAULT_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwcHppZWVtZnJtbGxzbGt4anJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzOTI2ODMsImV4cCI6MjA4MDk2ODY4M30.NPpPQK3cuuzoSeOblIUfvtI1Z1AIumX0j_dKmCJr9W8';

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
