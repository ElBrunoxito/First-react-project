import { createClient, SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl: string = import.meta.env.VITE_URL as string;
const supabaseKey: string = import.meta.env.VITE_API_KEY as string;

export const supabase: SupabaseClient = createClient(supabaseUrl, supabaseKey);