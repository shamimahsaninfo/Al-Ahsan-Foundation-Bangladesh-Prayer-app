import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
      },
    })
  : null;

// Helper for Google OAuth Login
export async function signInWithGoogle() {
  if (!supabase) {
    throw new Error('Supabase URL ও Key এখনো সংযুক্ত করা হয়নি। অনুগ্রহ করে Vercel Settings বা .env ফাইলে বসান।');
  }

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: typeof window !== 'undefined' ? window.location.origin : undefined,
    },
  });

  if (error) throw error;
  return data;
}

// Helper for Email / Gmail login
export async function signInWithEmail(email: string, password: string) {
  if (!supabase) {
    throw new Error('Supabase কনফিগার করা হয়নি।');
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) throw error;
  return data;
}

// Helper for Email / Gmail signup
export async function signUpWithEmail(email: string, password: string, fullName: string) {
  if (!supabase) {
    throw new Error('Supabase কনফিগার করা হয়নি।');
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
      },
    },
  });
  if (error) throw error;
  return data;
}

// Helper to save user prayer preferences into Supabase
export async function saveUserPrayerSettings(userId: string, settings: any) {
  if (!supabase) return null;
  const { data, error } = await supabase
    .from('user_prayer_settings')
    .upsert({
      user_id: userId,
      district_id: settings.districtId,
      lead_time_minutes: settings.leadTimeMinutes || 30,
      sound_enabled: settings.soundEnabled,
      email_alerts: settings.emailAlertsEnabled,
      updated_at: new Date().toISOString(),
    });
  if (error) {
    console.warn('Failed to sync settings to Supabase:', error.message);
  }
  return data;
}
