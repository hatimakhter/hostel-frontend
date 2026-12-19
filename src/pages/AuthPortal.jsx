import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import {
  GraduationCap,
  ShieldAlert,
  Crown,
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  Phone,
  Hash,
  Award,
  BookOpen,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  Building2,
  ArrowLeft,
} from 'lucide-react';

const roles = [
  {
    id: 'STUDENT',
    label: 'Student',
    sub: 'Room & Mess Portal',
    icon: GraduationCap,
    accent: 'from-amber-400 to-orange-500',
  },
  {
    id: 'WARDEN',
    label: 'Warden',
    sub: 'Wing & Gate Pass',
    icon: ShieldAlert,
    accent: 'from-emerald-400 to-teal-500',
  },
  {
    id: 'ADMIN',
    label: 'Admin',
    sub: 'Merit Engine',
    icon: Crown,
    accent: 'from-purple-400 to-indigo-500',
  },
];

export default function AuthPortal() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [selectedRole, setSelectedRole] = useState('STUDENT');
  const [mode, setMode] = useState('LOGIN'); // 'LOGIN' | 'REGISTER'
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
  });

  const [regForm, setRegForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    phone: '',
    registrationNumber: '',
    branch: 'CSE',
    yearOfStudy: 1,
    collegeRank: '',
  });

  const handleRoleSwitch = (roleId) => {
    setSelectedRole(roleId);
    setError('');
    setSuccessMsg('');
    if (roleId !== 'STUDENT') {
      setMode('LOGIN');
    }
  };

  // One-click autofill for testing Warden / Admin accounts
  const fillDemoCredentials = (role) => {
    setError('');
    if (role === 'WARDEN') {
      setSelectedRole('WARDEN');
      setMode('LOGIN');
      setLoginForm({ email: 'warden@hostelhub.in', password: 'warden123' });
    } else if (role === 'ADMIN') {
      setSelectedRole('ADMIN');
      setMode('LOGIN');
      setLoginForm({ email: 'admin@hostelhub.in', password: 'admin123' });
    }
  };

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await axiosClient.post('/auth/login', {
        email: loginForm.email.trim(),
        password: loginForm.password,
        userType: selectedRole,
      });

      const { token, user } = res.data;
      const resolvedRole = (user?.userType || selectedRole).toUpperCase();

      // Correct order: login(userData, token)
      login({ ...user, userType: resolvedRole }, token);

      if (resolvedRole === 'ADMIN') navigate('/admin');
      else if (resolvedRole === 'WARDEN') navigate('/warden');
      else navigate('/student');
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          'Invalid email, password, or selected role.'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);
    try {
      const payload = {
        ...regForm,
        yearOfStudy: Number(regForm.yearOfStudy),
        collegeRank: Number(regForm.collegeRank),
        userType: 'STUDENT',
      };
      const res = await axiosClient.post('/auth/register', payload);

      if (res.data?.token && res.data?.user) {
        // Correct order: login(userData, token)
        login({ ...res.data.user, userType: 'STUDENT' }, res.data.token);
        navigate('/student');
      } else {
        setSuccessMsg('Registration successful! Please sign in with your credentials.');
        setMode('LOGIN');
        setLoginForm({ email: regForm.email, password: regForm.password });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          'Registration failed. Check if email or registration number already exists.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Preview eligible room tier dynamically during student registration
  const getEligibleRoomPreview = (yr) => {
    const year = Number(yr);
    if (year === 4) return { label: '1-Bed Single Studio', img: '/singleRoom.png' };
    if (year === 3) return { label: '2-Bed Double Executive', img: '/doubleRoom.png' };
    return { label: '3-Bed Triple Suite', img: '/tirpleRoom.png' };
  };

  const roomPreview = getEligibleRoomPreview(regForm.yearOfStudy);

  return (
    <div className="relative min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 py-10 bg-[#060913] text-white overflow-hidden">
      {/* Ambient Background */}
      <img
        src="/campus_night.png"
        alt="Campus Night View"
        className="fixed inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
      />
      <div className="fixed inset-0 bg-gradient-to-br from-[#060913]/85 via-[#060913]/80 to-[#0a1124]/95 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative z-10 w-full max-w-5xl bg-[#0e1526]/90 backdrop-blur-2xl border border-white/15 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
      >
        {/* LEFT BRANDING & CAMPUS PANEL */}
        <div className="lg:col-span-5 relative p-8 flex flex-col justify-between bg-gradient-to-b from-[#131d36] to-[#0a0f1d] border-b lg:border-b-0 lg:border-r border-white/10">
          <img
            src="/hostel_front.png"
            alt="Hostel Building"
            className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none"
          />

          <div className="relative z-10 space-y-6">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-300 hover:text-amber-400 transition"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Campus Home
            </Link>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 font-black text-2xl flex items-center justify-center shadow-lg shadow-amber-500/25">
                H
              </div>
              <div>
                <h2 className="text-xl font-black tracking-tight text-white">HostelHub</h2>
                <p className="text-[11px] font-bold uppercase tracking-widest text-amber-400">
                  Smart Residential Portal
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-2">
              <h1 className="text-2xl sm:text-3xl font-black leading-tight">
                Merit-Driven Campus Living
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Sign in to view your allotted room, roommates, daily mess menu, gate passes, or manage residential wings.
              </p>
            </div>

            {/* Live Room Tier Card on Left Panel */}
            <div className="bg-white/[0.05] border border-white/10 rounded-2xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                <span className="flex items-center gap-1.5">
                  <Building2 className="w-3.5 h-3.5" />
                  {mode === 'REGISTER' ? 'Your Eligible Room Tier' : 'Automated Room Tiers'}
                </span>
              </div>

              {mode === 'REGISTER' ? (
                <div className="flex items-center gap-3">
                  <img
                    src={roomPreview.img}
                    alt={roomPreview.label}
                    className="w-16 h-12 rounded-xl object-cover border border-white/15"
                  />
                  <div>
                    <div className="text-xs font-extrabold text-white">{roomPreview.label}</div>
                    <div className="text-[11px] text-slate-400">
                      Based on Year {regForm.yearOfStudy} Selection
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5 text-xs text-slate-300">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>1st & 2nd Year → 3-Bed Triple Suite</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>3rd Year → 2-Bed Double Executive</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>4th Year → 1-Bed Single Studio</span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Demo Staff Credentials Helper */}
          <div className="relative z-10 pt-6 mt-6 border-t border-white/10 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Quick Staff Demo Auto-Fill
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => fillDemoCredentials('WARDEN')}
                className="px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-400/30 text-emerald-300 text-xs font-bold transition cursor-pointer"
              >
                Fill Warden Login
              </button>
              <button
                type="button"
                onClick={() => fillDemoCredentials('ADMIN')}
                className="px-3 py-1.5 rounded-xl bg-purple-500/15 hover:bg-purple-500/25 border border-purple-400/30 text-purple-300 text-xs font-bold transition cursor-pointer"
              >
                Fill Admin Login
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT FORM PANEL */}
        <div className="lg:col-span-7 p-6 sm:p-10 space-y-6">
          {/* Role Selector Cards */}
          <div className="space-y-2">
            <label className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              1. Select Portal Role
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {roles.map((r) => {
                const Icon = r.icon;
                const active = selectedRole === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => handleRoleSwitch(r.id)}
                    className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
                      active
                        ? 'bg-amber-400/15 border-amber-400 shadow-lg shadow-amber-500/10'
                        : 'bg-white/[0.03] border-white/10 hover:border-white/25'
                    }`}
                  >
                    <div
                      className={`w-8 h-8 rounded-xl bg-gradient-to-br ${r.accent} text-slate-950 flex items-center justify-center mb-2`}
                    >
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="text-xs sm:text-sm font-extrabold text-white">{r.label}</div>
                    <div className="text-[10px] text-slate-400 hidden sm:block">{r.sub}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Login / Register Switcher (Only Students can self-register) */}
          {selectedRole === 'STUDENT' && (
            <div className="grid grid-cols-2 gap-2 p-1 rounded-2xl bg-white/5 border border-white/10">
              <button
                type="button"
                onClick={() => {
                  setMode('LOGIN');
                  setError('');
                }}
                className={`py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  mode === 'LOGIN'
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Student Sign In
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('REGISTER');
                  setError('');
                }}
                className={`py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  mode === 'REGISTER'
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                New Student Register
              </button>
            </div>
          )}

          {/* Error & Success Alerts */}
          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-3.5 rounded-2xl bg-rose-500/15 border border-rose-500/35 text-rose-200 text-xs font-semibold"
              >
                {error}
              </motion.div>
            )}
            {successMsg && (
              <motion.div
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 text-emerald-200 text-xs font-semibold flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
                {successMsg}
              </motion.div>
            )}
          </AnimatePresence>

          {/* LOGIN FORM */}
          {mode === 'LOGIN' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">
                  {selectedRole === 'STUDENT' ? 'Registered Email' : `${selectedRole} Official Email`}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="email"
                    required
                    placeholder="you@hostelhub.in"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white outline-none focus:border-amber-400 transition"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 block mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    placeholder="••••••••"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    className="w-full pl-10 pr-11 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white outline-none focus:border-amber-400 transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-3 text-slate-400 hover:text-white cursor-pointer"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 disabled:opacity-60 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm shadow-lg shadow-amber-500/20 transition cursor-pointer"
              >
                {loading ? 'Authenticating...' : `Sign In as ${selectedRole}`}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          ) : (
            /* STUDENT REGISTRATION FORM */
            <form onSubmit={handleRegisterSubmit} className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    required
                    placeholder="First Name"
                    value={regForm.firstName}
                    onChange={(e) => setRegForm({ ...regForm, firstName: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm outline-none focus:border-amber-400"
                  />
                </div>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    required
                    placeholder="Last Name"
                    value={regForm.lastName}
                    onChange={(e) => setRegForm({ ...regForm, lastName: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="email"
                    required
                    placeholder="Student Email"
                    value={regForm.email}
                    onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm outline-none focus:border-amber-400"
                  />
                </div>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    required
                    pattern="\d{10}"
                    placeholder="10-Digit Mobile"
                    value={regForm.phone}
                    onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm outline-none focus:border-amber-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="relative">
                  <Hash className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    required
                    placeholder="Registration No (e.g. 22105128001)"
                    value={regForm.registrationNumber}
                    onChange={(e) =>
                      setRegForm({ ...regForm, registrationNumber: e.target.value })
                    }
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm outline-none focus:border-amber-400"
                  />
                </div>

                <div className="relative">
                  <BookOpen className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <select
                    value={regForm.branch}
                    onChange={(e) => setRegForm({ ...regForm, branch: e.target.value })}
                    className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-[#182136] border border-white/10 text-sm text-white outline-none focus:border-amber-400"
                  >
                    <option value="CSE">Computer Science (CSE)</option>
                    <option value="CSE (IoT)">CSE (IoT)</option>
                    <option value="ECE">Electronics (ECE)</option>
                    <option value="EE">Electrical (EE)</option>
                    <option value="ME">Mechanical (ME)</option>
                    <option value="CE">Civil (CE)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">
                    Academic Year (Determines Room Type)
                  </label>
                  <select
                    value={regForm.yearOfStudy}
                    onChange={(e) => setRegForm({ ...regForm, yearOfStudy: Number(e.target.value) })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#182136] border border-white/10 text-sm text-white outline-none focus:border-amber-400"
                  >
                    <option value={1}>1st Year (3-Bed Room)</option>
                    <option value={2}>2nd Year (3-Bed Room)</option>
                    <option value={3}>3rd Year (2-Bed Room)</option>
                    <option value={4}>4th Year (1-Bed Single Room)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-slate-400 block mb-1">
                    College Merit Rank (1 = Highest Priority)
                  </label>
                  <div className="relative">
                    <Award className="w-4 h-4 text-amber-400 absolute left-3.5 top-3" />
                    <input
                      type="number"
                      min={1}
                      required
                      placeholder="e.g. 12"
                      value={regForm.collegeRank}
                      onChange={(e) => setRegForm({ ...regForm, collegeRank: e.target.value })}
                      className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm outline-none focus:border-amber-400"
                    />
                  </div>
                </div>
              </div>

              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  placeholder="Create Password (min 6 characters)"
                  value={regForm.password}
                  onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                  className="w-full pl-10 pr-11 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm outline-none focus:border-amber-400"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-2.5 text-slate-400 hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 disabled:opacity-60 text-slate-950 font-extrabold py-3.5 rounded-xl text-sm shadow-lg shadow-amber-500/20 transition cursor-pointer"
              >
                {loading ? 'Creating Account...' : 'Register & Enter Merit Queue'}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
}