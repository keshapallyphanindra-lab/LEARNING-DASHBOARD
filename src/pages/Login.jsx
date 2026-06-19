import React, { useState } from 'react';
import { useStudent } from '../context/StudentContext';
import { LogIn } from 'lucide-react';

export function Login() {
  const { login, loginAsGuest } = useStudent();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email === 'admin@school.com' && password === 'admin123') {
      login();
    } else {
      setError('Invalid credentials. Try admin@school.com / admin123');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-7xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="relative overflow-hidden rounded-[32px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-2xl shadow-slate-900/5 dark:shadow-black/20 p-10">
          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />
          <div className="absolute left-0 bottom-0 h-52 w-52 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative z-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-indigo-100 bg-indigo-50/90 px-4 py-2 text-sm font-semibold text-indigo-700 dark:border-indigo-500/20 dark:bg-indigo-500/10 dark:text-indigo-300">
              <LogIn className="h-4 w-4" />
              LearnFlow Analytics
            </div>

            <div className="mt-10">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white">Learn faster with clearer progress.</h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500 dark:text-slate-400">
                Sign in to access your personalized learning dashboard, progress highlights, and AI-powered recommendations.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {[
                'Track study streaks',
                'See your strengths at a glance',
                'Set goals and stay on track',
                'Open easy-to-read reports'
              ].map((item) => (
                <div key={item} className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 p-4">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-[32px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-950 shadow-2xl shadow-slate-900/10 dark:shadow-black/20 p-10">
          <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-indigo-500 via-cyan-500 to-purple-500" />
          <div className="relative z-10">
            <div className="mb-8">
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Welcome back</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">Use the demo credentials or explore the dashboard as a guest.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50/90 dark:border-rose-500/30 dark:bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-200">
                  {error}
                </div>
              )}

              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">Email address</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@school.com"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
                />
              </label>

              <label className="block">
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">Password</span>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="admin123"
                  className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-indigo-400 dark:focus:ring-indigo-500/20"
                />
              </label>

              <div className="flex flex-col gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/20 transition hover:bg-indigo-700"
                >
                  Sign in to dashboard
                  <LogIn className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => loginAsGuest()}
                  className="rounded-2xl border border-slate-200 bg-transparent px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900/70"
                >
                  Explore guest demo
                </button>
              </div>
            </form>

            <p className="mt-6 text-xs text-slate-500 dark:text-slate-400">
              Tip: Use <span className="font-semibold text-slate-700 dark:text-slate-200">admin@school.com</span> / <span className="font-semibold text-slate-700 dark:text-slate-200">admin123</span> to access the full experience.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

