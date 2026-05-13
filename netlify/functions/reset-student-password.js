import { createClient } from '@supabase/supabase-js';

function temporaryPassword() {
  return `edison${Math.floor(1000 + Math.random() * 9000)}`;
}

export async function handler(event) {
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: JSON.stringify({ message: 'Method not allowed' }) };
  }

  const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !serviceRoleKey) {
    return { statusCode: 500, body: JSON.stringify({ message: 'Supabase server environment variables are missing.' }) };
  }

  const { studentId } = JSON.parse(event.body || '{}');
  const admin = createClient(supabaseUrl, serviceRoleKey);
  const password = temporaryPassword();

  const { data: profile, error: profileError } = await admin
    .from('profiles')
    .select('auth_user_id, full_name')
    .eq('id', studentId)
    .single();

  if (profileError || !profile?.auth_user_id) {
    return { statusCode: 404, body: JSON.stringify({ message: profileError?.message || 'Student profile not found.' }) };
  }

  const { data: authData, error: authError } = await admin.auth.admin.updateUserById(profile.auth_user_id, {
    password,
  });

  if (authError) {
    return { statusCode: 400, body: JSON.stringify({ message: authError.message }) };
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      username: authData.user.email?.replace('@edison.local', ''),
      password,
    }),
  };
}
