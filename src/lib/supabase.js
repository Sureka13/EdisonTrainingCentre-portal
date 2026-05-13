import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured ? createClient(supabaseUrl, supabaseAnonKey) : null;

export function usernameToEmail(username) {
  const value = username.trim().toLowerCase();
  return value.includes('@') ? value : `${value}@edison.local`;
}

export function profileToUser(profile) {
  if (!profile) return null;

  return {
    id: profile.id,
    authUserId: profile.auth_user_id,
    name: profile.full_name,
    username: profile.username || profile.email?.replace('@edison.local', '') || profile.full_name,
    role: profile.role,
    level: profile.level || profile.role,
    classId: profile.class_id,
    avatar: profile.avatar || profile.full_name?.slice(0, 2).toUpperCase() || 'ER',
    status: profile.status,
  };
}
