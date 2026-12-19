import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// สร้าง Supabase client จาก environment variables (.env.local)
export const supabase =
  supabaseUrl && supabaseKey ? createClient(supabaseUrl, supabaseKey) : null;

export interface WeatherReportRow {
  id: string;
  location_name: string;
  latitude: number | null;
  longitude: number | null;
  condition: string;
  note: string | null;
  nickname: string;
  created_at: string;
}
