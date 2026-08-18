import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { ShieldCheck, Lock, Mail, Eye, EyeOff, Loader2, ArrowLeft, Key, Sparkles, Building2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useNotification } from '../../context/NotificationContext';

export const AdminLogin = () => {
  const { login, isAuthenticated } = useAuth();
  const { showNotification } = useNotification();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState('admin@qatarheights.demo');
  const [password, setPassword] = useState('QatarAdmin2026!');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Redirect if already authenticated
  React.useEffect(() => {
    if (isAuthenticated) {
      navigate('/admin', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      await login(email, password);
      showNotification('Welcome back! Admin authenticated successfully.', 'success');
      const destination = location.state?.from?.pathname || '/admin';
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || 'Invalid email or password credentials.');
      showNotification(err.message || 'Login failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickDemoLogin = async () => {
    setEmail('admin@qatarheights.demo');
    setPassword('QatarAdmin2026!');
    setError('');
    setIsLoading(true);

    try {
      await login('admin@qatarheights.demo', 'QatarAdmin2026!');
      showNotification('Signed in with Demo Administrator profile.', 'success');
      const destination = location.state?.from?.pathname || '/admin';
      navigate(destination, { replace: true });
    } catch (err) {
      setError(err.message || 'Demo login failed');
      showNotification(err.message || 'Login failed', 'error');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-950 px-4 py-12 text-cream-100 relative overflow-hidden">
      {/* Background Decorative Gradients */}
      <div className="absolute inset-0 bg-subtle-pattern opacity-30 pointer-events-none" />
      <div className="absolute w-96 h-96 rounded-full bg-gold-600/10 blur-3xl -top-20 -right-20 pointer-events-none" />
      <div className="absolute w-96 h-96 rounded-full bg-emerald-700/20 blur-3xl -bottom-20 -left-20 pointer-events-none" />

      <div className="relative z-10 max-w-md w-full">
        {/* Back Link */}
        <div className="mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-cream-300 hover:text-gold-300 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Public Website</span>
          </Link>

          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gold-500/20 text-gold-300 border border-gold-500/30">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
            DEMO MODE
          </span>
        </div>

        {/* Card Container */}
        <div className="bg-white text-charcoal-900 rounded-sm border border-gold-500/30 shadow-2xl p-8 sm:p-10">
          {/* Header */}
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-full bg-emerald-950 text-gold-400 flex items-center justify-center mx-auto mb-4 border border-gold-500/40 shadow-md">
              <Building2 className="w-7 h-7" />
            </div>
            <span className="text-[11px] font-bold tracking-widest uppercase text-gold-700 block mb-1">
              Qatar Heights
            </span>
            <h1 className="font-serif text-2xl font-bold text-emerald-950">
              Management Demo Portal
            </h1>
            <p className="text-xs text-charcoal-500 mt-2 leading-relaxed">
              Demonstration dashboard for the proposed Qatar Heights property management experience.
            </p>
          </div>

          {error && (
            <div className="mb-5 p-3.5 bg-red-50 border border-red-300 rounded text-xs text-red-900 leading-snug">
              {error}
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@qatarheights.demo"
                  className="w-full pl-10 pr-3.5 py-2.5 text-sm bg-cream-50/70 border border-cream-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-700 mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-charcoal-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 text-sm bg-cream-50/70 border border-cream-300 rounded-sm focus:outline-none focus:ring-1 focus:ring-gold-500 focus:border-gold-500"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal-400 hover:text-charcoal-700 p-1"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 px-4 bg-emerald-950 hover:bg-emerald-900 text-cream-100 font-semibold text-xs uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60 mt-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-gold-400" />
                  <span>Authenticating...</span>
                </>
              ) : (
                <span>Sign In to Admin Dashboard</span>
              )}
            </button>
          </form>

          {/* Quick Demo One-Click Access */}
          <div className="mt-6 pt-5 border-t border-cream-200 text-center space-y-3">
            <button
              type="button"
              onClick={handleQuickDemoLogin}
              disabled={isLoading}
              className="w-full py-2.5 px-4 bg-gold-600 hover:bg-gold-500 text-emerald-950 font-bold text-xs uppercase tracking-wider rounded-sm flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer disabled:opacity-60"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>One-Click Demo Login</span>
            </button>

            <div className="text-[11px] text-charcoal-400 bg-cream-100 p-2.5 rounded border border-cream-200 text-left space-y-1">
              <div className="flex justify-between">
                <span className="font-semibold text-charcoal-700">Demo User:</span>
                <code className="text-emerald-900 font-mono">admin@qatarheights.demo</code>
              </div>
              <div className="flex justify-between">
                <span className="font-semibold text-charcoal-700">Password:</span>
                <code className="text-emerald-900 font-mono">QatarAdmin2026!</code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
