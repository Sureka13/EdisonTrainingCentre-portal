import { useNavigate } from 'react-router-dom';
import { LockKeyhole, UserRound } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../hooks/useAuth.jsx';
import Button from './Button.jsx';

export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    const result = await login(username, password);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    navigate(result.user.role === 'teacher' ? '/teacher' : '/dashboard');
  }

  return (
    <div className="glass-panel w-full max-w-md rounded-[2rem] p-7 shadow-soft sm:p-8">
      <div className="mb-8">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-edison-red">Welcome back</p>
        <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white">Student Login</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">
          Use the classroom laptop account provided by Edison Robotics Centre.
        </p>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit}>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Username</span>
          <span className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/5">
            <UserRound size={18} />
            <input
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              placeholder="username"
              type="text"
            />
          </span>
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-slate-700 dark:text-slate-200">Password</span>
          <span className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-slate-500 shadow-sm dark:border-white/10 dark:bg-white/5">
            <LockKeyhole size={18} />
            <input
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full bg-transparent text-sm font-semibold text-slate-900 outline-none placeholder:text-slate-400 dark:text-white"
              placeholder="password"
              type="password"
            />
          </span>
        </label>
        {error && <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm font-bold text-edison-red dark:bg-red-500/10">{error}</p>}
        <Button className="mt-2 w-full" type="submit">Login</Button>
      </form>

      <div className="mt-5 rounded-2xl bg-slate-50 p-4 text-xs font-semibold leading-6 text-slate-500 dark:bg-white/5 dark:text-slate-400">
        <p><strong className="text-slate-800 dark:text-white">Teacher:</strong> teacher / Edison@123</p>
        <p><strong className="text-slate-800 dark:text-white">Student:</strong> aiden.tan / edison123</p>
      </div>

      <p className="mt-7 text-center text-sm font-medium text-slate-600 dark:text-slate-300">
        New student?{' '}
        <a className="font-extrabold text-edison-red hover:text-edison-redDark" href="#register">
          Register with your teacher
        </a>
      </p>
    </div>
  );
}
