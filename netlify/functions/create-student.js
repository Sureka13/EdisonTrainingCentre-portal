import { createClient } from '@supabase/supabase-js';

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function usernameFromName(name) {
  return name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .join('.');
}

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

  const admin = createClient(supabaseUrl, serviceRoleKey);
  const { name, level, classId } = JSON.parse(event.body || '{}');

  if (!name || !level || !classId) {
    return { statusCode: 400, body: JSON.stringify({ message: 'Name, level, and class are required.' }) };
  }

  const baseUsername = usernameFromName(name);
  const suffix = Math.floor(100 + Math.random() * 900);
  const username = `${baseUsername}.${suffix}`;
  const email = `${username}@edison.local`;
  const password = temporaryPassword();

  const { data: authData, error: authError } = await admin.auth.admin.createUser({
    email,
    password,
    email_confirm: true,
    user_metadata: { full_name: name, role: 'student' },
  });

  if (authError) {
    return { statusCode: 400, body: JSON.stringify({ message: authError.message }) };
  }

  const { data: profile, error: profileError } = await admin
    .from('profiles')
    .insert({
      auth_user_id: authData.user.id,
      full_name: name,
      username,
      role: 'student',
      level,
      avatar: initials(name),
      status: 'active',
    })
    .select()
    .single();

  if (profileError) {
    return { statusCode: 400, body: JSON.stringify({ message: profileError.message }) };
  }

  const { error: classError } = await admin.from('class_students').insert({
    class_id: classId,
    student_id: profile.id,
  });

  if (classError) {
    return { statusCode: 400, body: JSON.stringify({ message: classError.message }) };
  }

  return {
    statusCode: 200,
    body: JSON.stringify({
      username,
      password,
      student: profile,
    }),
  };
}
