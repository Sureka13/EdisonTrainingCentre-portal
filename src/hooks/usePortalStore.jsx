import { createContext, useCallback, useContext, useState } from 'react';
import { defaultClasses, defaultUsers } from '../data/seedData.js';
import { isSupabaseConfigured, profileToUser, supabase } from '../lib/supabase.js';

const PortalStoreContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function initials(name) {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

function usernameFromName(name, users) {
  const base = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .join('.');
  let candidate = base || 'student';
  let count = 2;

  while (users.some((user) => user.username === candidate)) {
    candidate = `${base}.${count}`;
    count += 1;
  }

  return candidate;
}

function temporaryPassword() {
  return `edison${Math.floor(1000 + Math.random() * 9000)}`;
}

function normalizeClass(classItem) {
  return {
    id: classItem.id,
    name: classItem.name,
    level: classItem.level,
    teacher: classItem.teacher || 'Teacher',
    teacherId: classItem.teacher_id,
    schedule: classItem.schedule,
    courses: classItem.courses || [],
    status: classItem.status,
  };
}

export function PortalStoreProvider({ children }) {
  const [users, setUsers] = useState(() => readStorage('portal-users', defaultUsers));
  const [classes, setClasses] = useState(() => readStorage('portal-classes', defaultClasses));
  const [loading, setLoading] = useState(false);
  const [storeError, setStoreError] = useState('');

  const loadPortalData = useCallback(async () => {
    if (!isSupabaseConfigured) return;

    setLoading(true);
    setStoreError('');

    const [
      { data: classRows, error: classError },
      { data: profileRows, error: profileError },
      { data: classStudentRows, error: classStudentError },
    ] = await Promise.all([
      supabase.from('classes').select('*').order('created_at', { ascending: false }),
      supabase.from('profiles').select('*').order('created_at', { ascending: false }),
      supabase.from('class_students').select('class_id, student_id'),
    ]);

    if (classError || profileError || classStudentError) {
      setStoreError(classError?.message || profileError?.message || classStudentError?.message || 'Unable to load portal data.');
      setLoading(false);
      return;
    }

    const classByStudent = new Map((classStudentRows || []).map((row) => [row.student_id, row.class_id]));

    setClasses((classRows || []).map(normalizeClass));
    setUsers(
      (profileRows || [])
        .map((profile) => profileToUser({ ...profile, class_id: classByStudent.get(profile.id) }))
        .filter(Boolean),
    );
    setLoading(false);
  }, []);

  function persistUsers(nextUsers) {
    setUsers(nextUsers);
    writeStorage('portal-users', nextUsers);
  }

  function persistClasses(nextClasses) {
    setClasses(nextClasses);
    writeStorage('portal-classes', nextClasses);
  }

  async function addClass(classData) {
    if (isSupabaseConfigured) {
      const { data, error } = await supabase
        .from('classes')
        .insert({
          name: classData.name,
          level: classData.level,
          schedule: classData.schedule,
          courses: classData.courses
            .split(',')
            .map((course) => course.trim())
            .filter(Boolean),
          status: 'active',
        })
        .select()
        .single();

      if (error) {
        setStoreError(error.message);
        throw error;
      }

      const nextClass = normalizeClass(data);
      setClasses([nextClass, ...classes]);
      return nextClass;
    }

    const nextClass = {
      id: `class-${Date.now()}`,
      name: classData.name,
      level: classData.level,
      teacher: classData.teacher,
      schedule: classData.schedule,
      courses: classData.courses
        .split(',')
        .map((course) => course.trim())
        .filter(Boolean),
      status: 'active',
    };
    persistClasses([nextClass, ...classes]);
    return nextClass;
  }

  async function addStudent(studentData) {
    if (isSupabaseConfigured) {
      const response = await fetch('/.netlify/functions/create-student', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentData),
      });
      const result = await response.json();

      if (!response.ok) {
        const error = new Error(result.message || 'Unable to create student.');
        setStoreError(error.message);
        throw error;
      }

      await loadPortalData();
      return {
        username: result.username,
        password: result.password,
        student: profileToUser(result.student),
      };
    }

    const username = usernameFromName(studentData.name, users);
    const password = temporaryPassword();
    const nextStudent = {
      id: `student-${Date.now()}`,
      name: studentData.name,
      username,
      password,
      role: 'student',
      level: studentData.level,
      classId: studentData.classId,
      avatar: initials(studentData.name),
      status: 'active',
    };
    persistUsers([nextStudent, ...users]);
    return { username, password, student: nextStudent };
  }

  async function deactivateStudent(studentId) {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('profiles').update({ status: 'inactive' }).eq('id', studentId);
      if (error) {
        setStoreError(error.message);
        return;
      }
    }

    persistUsers(users.map((user) => (user.id === studentId ? { ...user, status: 'inactive' } : user)));
  }

  async function reactivateStudent(studentId) {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('profiles').update({ status: 'active' }).eq('id', studentId);
      if (error) {
        setStoreError(error.message);
        return;
      }
    }

    persistUsers(users.map((user) => (user.id === studentId ? { ...user, status: 'active' } : user)));
  }

  async function removeStudent(studentId) {
    if (isSupabaseConfigured) {
      const { error } = await supabase.from('profiles').delete().eq('id', studentId);
      if (error) {
        setStoreError(error.message);
        return;
      }
    }

    persistUsers(users.filter((user) => user.id !== studentId));
  }

  function resetStudentPassword(studentId) {
    if (isSupabaseConfigured) {
      return fetch('/.netlify/functions/reset-student-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId }),
      })
        .then(async (response) => {
          const result = await response.json();
          if (!response.ok) {
            throw new Error(result.message || 'Unable to reset password.');
          }
          return result;
        })
        .catch((error) => {
          setStoreError(error.message);
          throw error;
        });
    }

    const password = temporaryPassword();
    persistUsers(users.map((user) => (user.id === studentId ? { ...user, password } : user)));
    const user = users.find((item) => item.id === studentId);
    return { username: user?.username, password };
  }

  const value = {
    users,
    classes,
    loading,
    storeError,
    students: users.filter((user) => user.role === 'student'),
    teachers: users.filter((user) => user.role === 'teacher'),
    addClass,
    addStudent,
    deactivateStudent,
    reactivateStudent,
    removeStudent,
    resetStudentPassword,
    loadPortalData,
  };

  return <PortalStoreContext.Provider value={value}>{children}</PortalStoreContext.Provider>;
}

export function usePortalStore() {
  const context = useContext(PortalStoreContext);
  if (!context) {
    throw new Error('usePortalStore must be used within PortalStoreProvider');
  }
  return context;
}
