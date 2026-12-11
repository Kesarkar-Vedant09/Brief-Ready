import React, { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Layers, Mail, Lock, User, Briefcase, UserCheck, Zap } from 'lucide-react';
import { useBrief } from '../context/BriefContext';

export default function AuthPage({ mode = 'login' }) {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'client' ? 'client' : 'freelancer';

  const [role, setRole] = useState(initialRole);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login, register, loginDemo } = useBrief();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (mode === 'login') {
      const res = login({ email, password, role });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      navigate(role === 'freelancer' ? '/freelancer/dashboard' : '/client/dashboard');
    } else {
      const res = register({ name, email, password, role });
      if (!res.ok) {
        setError(res.error);
        return;
      }
      navigate(role === 'freelancer' ? '/freelancer/dashboard' : '/client/dashboard');
    }
  };

  const handleDemo = () => {
    loginDemo(role);
    navigate(role === 'freelancer' ? '/freelancer/dashboard' : '/client/dashboard');
  };

  return (
    <div className="min-h-screen flow-bg flex flex-col justify-center items-center px-4 py-12 relative">
      <div className="absolute top-5 left-5 flex items-center gap-2">
        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-200 rounded-full border border-white/10 inline-flex items-center gap-1.5 text-xs font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>
        <button
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-white/5 hover:bg-white/10 text-slate-300 rounded-full border border-white/10 text-xs font-medium"
        >
          Home
        </button>
      </div>

      <div className="flow-card rounded-3xl w-full max-w-md p-8">
        <div className="flex flex-col items-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#5B4DFB] to-[#7C69EF] flex items-center justify-center shadow-lg shadow-[#5B4DFB]/30 mb-3">
            <Layers className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-white">
            {mode === 'login' ? 'Sign In to BriefReady' : 'Create BriefReady Account'}
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            {mode === 'login' ? 'Continue to your scope workspace' : 'Start scoping requests with zero guesswork'}
          </p>
        </div>

        {/* Role Selector */}
        <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#0B0D17] border border-white/10 mb-6">
          <button
            type="button"
            onClick={() => setRole('freelancer')}
            className={`py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              role === 'freelancer' ? 'flow-pill-active' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Briefcase className="w-3.5 h-3.5" />
            Freelancer
          </button>
          <button
            type="button"
            onClick={() => setRole('client')}
            className={`py-2.5 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
              role === 'client' ? 'flow-pill-active' : 'text-slate-400 hover:text-white'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            Client
          </button>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'register' && (
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Vedant Kesarkar"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'freelancer' ? 'vedant@briefready.dev' : 'aarav@urbancraft.in'}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0D101D] border border-white/10 text-sm text-white focus:border-[#5B4DFB] outline-none"
              />
            </div>
          </div>

          <button type="submit" className="w-full flow-glow-btn text-white py-3 rounded-xl font-semibold text-sm">
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="my-5 flex items-center gap-3">
          <div className="h-px flex-1 bg-white/10" />
          <span className="text-[11px] text-slate-500 uppercase">Or instant demo</span>
          <div className="h-px flex-1 bg-white/10" />
        </div>

        <button
          type="button"
          onClick={handleDemo}
          className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-slate-200 text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
        >
          <Zap className="w-4 h-4 text-amber-400" />
          One-Click Demo ({role === 'freelancer' ? 'Freelancer' : 'Client'})
        </button>

        <p className="mt-6 text-center text-xs text-slate-400">
          {mode === 'login' ? (
            <>
              Don&apos;t have an account?{' '}
              <Link to={`/register?role=${role}`} className="text-indigo-400 hover:text-indigo-300 font-semibold">
                Sign Up
              </Link>
            </>
          ) : (
            <>
              Already registered?{' '}
              <Link to={`/login?role=${role}`} className="text-indigo-400 hover:text-indigo-300 font-semibold">
                Sign In
              </Link>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
