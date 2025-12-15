import { createClient } from '@supabase/supabase-js';

// Configuration helper that checks multiple environment variable patterns
// This supports Vite (import.meta.env), Next.js, CRA, and standard Node process.env
const getEnv = (key: string) => {
    // 1. Check Vite (import.meta.env)
    try {
        const meta = import.meta as any;
        if (typeof meta !== 'undefined' && meta.env) {
            if (meta.env[`VITE_${key}`]) return meta.env[`VITE_${key}`];
            if (meta.env[key]) return meta.env[key];
        }
    } catch (e) {
        // Ignore errors in environments where import.meta is not supported
    }

    // 2. Check standard process.env (Node/Webpack/Next.js)
    if (typeof process !== 'undefined' && process.env) {
        if (process.env[key]) return process.env[key];
        if (process.env[`NEXT_PUBLIC_${key}`]) return process.env[`NEXT_PUBLIC_${key}`];
        if (process.env[`REACT_APP_${key}`]) return process.env[`REACT_APP_${key}`];
        if (process.env[`VITE_${key}`]) return process.env[`VITE_${key}`];
    }

    // 3. Check LocalStorage (Manually set via UI)
    if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(key);
    }
    return '';
};

// Hardcoded defaults provided by user for permanent connection
const DEFAULT_SUPABASE_URL = 'https://zppzieemfrmllslkxjrm.supabase.co';
const DEFAULT_SUPABASE_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpwcHppZWVtZnJtbGxzbGt4anJtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUzOTI2ODMsImV4cCI6MjA4MDk2ODY4M30.NPpPQK3cuuzoSeOblIUfvtI1Z1AIumX0j_dKmCJr9W8';

const supabaseUrl = getEnv('SUPABASE_URL') || DEFAULT_SUPABASE_URL;
const supabaseKey = getEnv('SUPABASE_KEY') || DEFAULT_SUPABASE_KEY;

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