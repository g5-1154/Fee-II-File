import{createClient}from'@supabase/supabase-js';const supabaseUrl=process.env.NEXT_PUBLIC_SUPABASE_URL;const supabaseAnonKey=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
const supabase url=import.meta.env.NEXT_PUBLIC_SUPABASE_URL;
const supabase anon key=import.meta.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
export const supabase=createClient(supabaseUrl,supabaseAnonKey);