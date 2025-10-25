import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Replace these with your actual Supabase project URL and anon key
const supabaseUrl = 'https://ekxgadowmhbweftmxbjw.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVreGdhZG93bWhid2VmdG14Ymp3Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5NDgzMTMsImV4cCI6MjA3NTUyNDMxM30.-tmel8O0MQxZkHULU0mdvf9oTVoro6w1ZOBeSSYdyy0';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
