import { createContext, useContext, useEffect, useState } from 'react';
import { usePortalStore } from './usePortalStore.jsx';
import { isSupabaseConfigured, profileToUser, supabase, usernameToEmail } from '../lib/supabase.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const { users, loadPortalData } = usePortalStore();
  const [currentUserId, setCurrentUserId] = useState(() => localStorage.getItem('portal-current-user'));
  const [supabaseUser, setSupabaseUser] = useState(null);
  const [loading, setLoading] = useState(isSupabaseConfigured);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return undefined;
    }

    let active = true;

    async function loadSession() {
      const { data } = await supabase.auth.getSession();
      const authUser = data.session?.user;

      if (!authUser) {
        if (active) {
          setSupabaseUser(null);
          setLoading(false);
        }
        return;
      }

      const profile = await loadProfile(authUser.id);
      await loadPortalData();

      if (active) {
        setSupabaseUser(profileToUser(profile));
        setLoading(false);
      }
    }

    loadSession();

    const { data: listener } = supabase.auth.onAuthStateChange(async (_event, session) => {
      const authUser = session?.user;

      if (!authUser) {
        setSupabaseUser(null);
        setLoading(false);
        return;
      }

      const profile = await loadProfile(authUser.id);
      await loadPortalData();
      setSupabaseUser(profileToUser(profile));
      setLoading(false);
    });

    return () => {
      active = false;
      listener.subscription.unsubscribe();
    };
  }, [loadPortalData]);

  async function loadProfile(authUserId) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('auth_user_id', authUserId)
      .eq('status', 'active')
      .single();

    if (error) {
      return null;
    }

    return data;
  }

  const localUser = users.find((user) => user.id === currentUserId && user.status === 'active') || null;
  const currentUser = isSupabaseConfigured ? supabaseUser : localUser;

  async function login(username, password) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: usernameToEmail(username),
        password,
      });

      if (error) {
        return { ok: false, message: error.message };
      }

      const profile = await loadProfile(data.user.id);
      await loadPortalData();
      const user = profileToUser(profile);

      if (!user) {
        await supabase.auth.signOut();
        return { ok: false, message: 'No active portal profile was found for this account.' };
      }

      setSupabaseUser(user);
      return { ok: true, user };
    }

    const user = users.find(
      (item) =>
        item.username.trim().toLowerCase() === username.trim().toLowerCase() &&
        item.password === password &&
        item.status === 'active',
    );

    if (!user) {
      return { ok: false, message: 'Username or password is incorrect, or the account is inactive.' };
    }

    localStorage.setItem('portal-current-user', user.id);
    setCurrentUserId(user.id);
    return { ok: true, user };
  }

  async function logout() {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
      setSupabaseUser(null);
      return;
    }

    localStorage.removeItem('portal-current-user');
    setCurrentUserId(null);
  }

  const value = {
    currentUser,
    isAuthenticated: Boolean(currentUser),
    loading,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
