import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { LogOut, Menu, X, LayoutDashboard, Sparkles } from 'lucide-react';

export default function Navbar() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMobileOpen(false);
    navigate('/auth', { replace: true });
  };

  const getDashboardPath = () => {
    const role = user?.userType?.toUpperCase();
    if (role === 'ADMIN') return '/admin';
    if (role === 'WARDEN') return '/warden';
    return '/student';
  };

  const isOnDashboard = ['/admin', '/warden', '/student'].includes(location.pathname);

  return (
    <nav className="bg-[#060913]/85 backdrop-blur-2xl text-white border-b border-white/10 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Custom H Emblem */}
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ rotate: -5, scale: 1.06 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-slate-950 flex items-center justify-center font-black text-xl shadow-lg shadow-amber-500/25"
          >
            H
          </motion.div>
          <div className="leading-tight">
            <div className="font-extrabold text-base tracking-tight text-white">
              Hostel<span className="text-amber-400">Hub</span>
            </div>
            <div className="text-[10px] font-bold tracking-widest uppercase text-slate-400">
              Smart Campus Living
            </div>
          </div>
        </Link>

        {/* Center Links */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <a href="/#home" className="hover:text-amber-400 transition">Home</a>
          <a href="/#features" className="hover:text-amber-400 transition">Facilities</a>
          <a href="/#rules" className="hover:text-amber-400 transition">Allotment</a>
          <a href="/#gallery" className="hover:text-amber-400 transition">Campus</a>
          <a href="/#notices" className="hover:text-amber-400 transition">Notices</a>
        </div>

        {/* Right Controls: Logout ONLY shows after valid login */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              {!isOnDashboard && (
                <Link
                  to={getDashboardPath()}
                  className="flex items-center gap-1.5 text-xs font-extrabold text-amber-300 hover:text-amber-200 px-3.5 py-2 rounded-xl bg-amber-400/10 border border-amber-400/25 transition"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  Dashboard
                </Link>
              )}

              <div className="flex items-center gap-2 text-xs bg-white/5 border border-white/10 pl-3 pr-2 py-1.5 rounded-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold text-slate-200">{user.firstName}</span>
                <span className="uppercase font-black bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full text-[10px]">
                  {user.userType}
                </span>
              </div>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                onClick={handleLogout}
                className="flex items-center gap-1.5 text-xs font-bold text-rose-300 hover:text-white bg-rose-500/15 hover:bg-rose-500/30 border border-rose-500/30 px-3.5 py-2 rounded-xl transition cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Logout
              </motion.button>
            </>
          ) : (
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
              <Link
                to="/auth"
                className="inline-flex items-center gap-1.5 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-extrabold text-sm px-6 py-2.5 rounded-full shadow-lg shadow-amber-500/20 transition"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Sign In
              </Link>
            </motion.div>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 cursor-pointer"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#0a0f1d]/98 backdrop-blur-2xl border-b border-white/10 px-4 py-5 space-y-4 overflow-hidden"
          >
            <div className="grid grid-cols-2 gap-2 text-sm text-slate-300">
              <a href="/#home" onClick={() => setMobileOpen(false)} className="p-2.5 rounded-xl hover:bg-white/5 hover:text-amber-400">Home</a>
              <a href="/#features" onClick={() => setMobileOpen(false)} className="p-2.5 rounded-xl hover:bg-white/5 hover:text-amber-400">Facilities</a>
              <a href="/#rules" onClick={() => setMobileOpen(false)} className="p-2.5 rounded-xl hover:bg-white/5 hover:text-amber-400">Allotment</a>
              <a href="/#gallery" onClick={() => setMobileOpen(false)} className="p-2.5 rounded-xl hover:bg-white/5 hover:text-amber-400">Campus</a>
              <a href="/#notices" onClick={() => setMobileOpen(false)} className="p-2.5 rounded-xl hover:bg-white/5 hover:text-amber-400">Notices</a>
            </div>

            <div className="pt-3 border-t border-white/10">
              {isAuthenticated ? (
                <div className="flex items-center justify-between gap-3">
                  <Link
                    to={getDashboardPath()}
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center bg-amber-400 text-slate-950 font-extrabold text-xs py-3 rounded-xl"
                  >
                    Open Dashboard ({user.userType})
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="px-4 py-3 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-extrabold flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" /> Logout
                  </button>
                </div>
              ) : (
                <Link
                  to="/auth"
                  onClick={() => setMobileOpen(false)}
                  className="block w-full text-center bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold text-sm py-3 rounded-xl shadow-lg"
                >
                  Sign In / Register
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}