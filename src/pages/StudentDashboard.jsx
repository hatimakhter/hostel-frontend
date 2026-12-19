import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import {
  Send,
  Utensils,
  Bell,
  CreditCard,
  ShieldCheck,
  Users,
  CalendarClock,
  Star,
  CheckCircle2,
  Clock,
  Sparkles,
  QrCode,
  Wrench,
  FileText,
  BedDouble,
  RefreshCw,
  MapPin,
  Phone,
} from 'lucide-react';

export default function StudentDashboard() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(user);
  const [roommates, setRoommates] = useState([]);
  const [bedNumber, setBedNumber] = useState('Bed #1');
  const [roomCapacity, setRoomCapacity] = useState(null);

  const [activeSection, setActiveSection] = useState('overview');
  const [toast, setToast] = useState('');

  // Maintenance & Room Change State
  const [complaint, setComplaint] = useState({ category: 'Electrical', title: '', description: '' });
  const [complaints, setComplaints] = useState([]);

  // Gate Pass State
  const [leaveForm, setLeaveForm] = useState({
    reason: '',
    fromDate: '',
    toDate: '',
    emergencyPhone: '',
  });
  const [leaves, setLeaves] = useState([]);

  // Mess Feedback State
  const [messRating, setMessRating] = useState(5);
  const [messMeal, setMessMeal] = useState('Lunch');
  const [messComment, setMessComment] = useState('');
  const [messHistory, setMessHistory] = useState([]);

  const showNotification = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  };

  const fetchDashboardData = async () => {
    try {
      const [meRes, cRes, gpRes, mfRes] = await Promise.all([
        axiosClient.get('/student/me'),
        axiosClient.get('/student/complaints'),
        axiosClient.get('/student/gate-pass'),
        axiosClient.get('/student/mess-feedback'),
      ]);

      if (meRes.data?.profile) {
        setProfile(meRes.data.profile);
        setRoommates(meRes.data.roommates || []);
        if (meRes.data.bedNumber) setBedNumber(meRes.data.bedNumber);
        if (meRes.data.roomCapacity) setRoomCapacity(meRes.data.roomCapacity);
      } else if (meRes.data) {
        setProfile(meRes.data);
      }

      if (Array.isArray(cRes.data)) setComplaints(cRes.data);
      if (Array.isArray(gpRes.data)) setLeaves(gpRes.data);
      if (Array.isArray(mfRes.data)) setMessHistory(mfRes.data);
    } catch {
      // Fallback to local profile if offline
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  // Exact Room Photo & Specs based on Allocated Room Capacity / Year
  const getAllocatedRoomConfig = () => {
    const cap =
      roomCapacity ||
      (profile?.yearOfStudy === 4 ? 1 : profile?.yearOfStudy === 3 ? 2 : 3);

    if (cap === 1) {
      return {
        tierLabel: '1-Bed Single Studio',
        capacity: 1,
        image: '/singleRoom.png',
        furniture: 'Single Bed • Study Workstation • Chair • Bookshelf • Wardrobe',
      };
    }
    if (cap === 2) {
      return {
        tierLabel: '2-Bed Double Executive',
        capacity: 2,
        image: '/doubleRoom.png',
        furniture: '2 Beds • 2 Study Desks • 2 Chairs • 2 Wardrobes',
      };
    }
    return {
      tierLabel: '3-Bed Triple Suite',
      capacity: 3,
      image: '/tirpleRoom.png',
      furniture: '3 Beds • 3 Study Desks • Bookshelves • 3 Wardrobes',
    };
  };

  const roomVisual = getAllocatedRoomConfig();
  const isAllotted = Boolean(profile?.allottedRoomNumber);

  // Extract Floor from Room Number (e.g., A-101 -> 1st Floor, B-201 -> 2nd Floor, C-301 -> 3rd Floor)
  const getFloorLabel = (roomNo) => {
    if (!roomNo) return 'Assigned Wing';
    const match = roomNo.match(/(\d)/);
    if (!match) return 'Ground Floor';
    const floorDigit = match[1];
    if (floorDigit === '1') return '1st Floor';
    if (floorDigit === '2') return '2nd Floor';
    if (floorDigit === '3') return '3rd Floor';
    return `${floorDigit}th Floor`;
  };

  const handleComplaintSubmit = async (e) => {
    e.preventDefault();
    const fullTitle = `[${complaint.category}] ${complaint.title}`;
    try {
      const res = await axiosClient.post('/student/complaints', {
        title: fullTitle,
        description: complaint.description,
      });
      setComplaints((prev) => [res.data, ...prev]);
    } catch {
      setComplaints((prev) => [
        { id: Date.now(), title: fullTitle, status: 'PENDING', createdAt: new Date().toISOString() },
        ...prev,
      ]);
    }
    setComplaint({ category: 'Electrical', title: '', description: '' });
    showNotification('Request sent to Warden desk!');
  };

  const handleLeaveSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/student/gate-pass', leaveForm);
      setLeaves((prev) => [res.data, ...prev]);
    } catch {
      setLeaves((prev) => [{ id: Date.now(), ...leaveForm, status: 'PENDING' }, ...prev]);
    }
    setLeaveForm({ reason: '', fromDate: '', toDate: '', emergencyPhone: '' });
    showNotification('Gate pass request submitted to Warden!');
  };

  const handleMessSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/student/mess-feedback', {
        meal: messMeal,
        rating: messRating,
        comment: messComment,
      });
      setMessHistory((prev) => [res.data, ...prev]);
    } catch {
      setMessHistory((prev) => [
        { id: Date.now(), meal: messMeal, rating: messRating, comment: messComment },
        ...prev,
      ]);
    }
    setMessComment('');
    showNotification('Mess feedback sent to Warden & Mess Committee!');
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] text-white py-8 px-4 overflow-hidden">
      <img
        src="/campus_night.png"
        alt="Night Campus Background"
        className="fixed inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#060913]/80 via-[#060913]/88 to-[#060913]/95 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 max-w-7xl mx-auto space-y-7"
      >
        {/* Toast Alert */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-4 rounded-2xl bg-emerald-500/20 backdrop-blur-xl border border-emerald-400/40 text-emerald-200 text-sm font-bold flex items-center gap-2.5 shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* TOP HEADER & REFRESH + NAVIGATION TABS */}
        <div className="bg-[#111827]/85 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-2xl">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-amber-400/15 text-amber-300 border border-amber-400/30">
                Resident Portal
              </span>
              <span className="text-xs text-slate-400">
                Reg No: <strong className="text-white">{profile?.registrationNumber || 'N/A'}</strong>
              </span>
              <button
                onClick={fetchDashboardData}
                title="Refresh Allocation Status"
                className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:text-amber-300 bg-white/5 px-2.5 py-0.5 rounded-full cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Sync
              </button>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black mt-1.5">
              {profile?.firstName || 'Resident'} {profile?.lastName || ''}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              {profile?.branch || 'CSE'} • Year {profile?.yearOfStudy || 1} • Merit Rank{' '}
              <span className="text-amber-400 font-extrabold">#{profile?.collegeRank || '—'}</span>
            </p>
          </div>

          <div className="flex flex-wrap gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10">
            {[
              { id: 'overview', label: 'My Room & Tickets' },
              { id: 'mess', label: 'Mess & Feedback' },
              { id: 'leave', label: 'Gate Pass' },
              { id: 'idcard', label: 'Digital ID Card' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  activeSection === tab.id
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* HERO ALLOCATED ROOM SHOWCASE (EXACT ROOM PHOTO + ROOM NO + BED # + REAL ROOMMATES) */}
        <div className="bg-[#111827]/90 backdrop-blur-xl border border-amber-400/30 rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-12">
          {/* Allocated Room Interior Image */}
          <div className="lg:col-span-5 relative min-h-[260px] sm:min-h-[320px]">
            <img
              src={roomVisual.image}
              alt={roomVisual.tierLabel}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b101d] via-transparent to-black/35" />
            <div className="absolute top-4 left-4 flex flex-wrap gap-2">
              <span className="px-3.5 py-1 rounded-full text-xs font-extrabold bg-slate-950/90 text-amber-400 border border-amber-400/40">
                {roomVisual.tierLabel}
              </span>
              {isAllotted && (
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-emerald-500 text-slate-950">
                  {bedNumber}
                </span>
              )}
            </div>
            <div className="absolute bottom-4 left-4 right-4">
              <div className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Room Furniture & Setup
              </div>
              <div className="text-xs font-semibold text-white mt-0.5">{roomVisual.furniture}</div>
            </div>
          </div>

          {/* Room Number, Floor, Block & Roommates */}
          <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold ${
                    isAllotted
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                      : 'bg-amber-400/20 text-amber-300 border border-amber-400/30'
                  }`}
                >
                  {isAllotted ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" /> Allocated Room Confirmed
                    </>
                  ) : (
                    <>
                      <Clock className="w-3.5 h-3.5" /> Merit Queue Active
                    </>
                  )}
                </span>

                <h2 className="text-3xl sm:text-5xl font-black text-white mt-3 tracking-tight">
                  {isAllotted ? `Room ${profile.allottedRoomNumber}` : 'Not Allotted Yet'}
                </h2>

                {isAllotted ? (
                  <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-slate-300 mt-2">
                    <span className="inline-flex items-center gap-1 font-bold text-amber-300">
                      <MapPin className="w-4 h-4" />
                      {profile.hostelBlock || 'Block A'} ({getFloorLabel(profile.allottedRoomNumber)})
                    </span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1 font-bold text-emerald-300">
                      <BedDouble className="w-4 h-4" />
                      Assigned: {bedNumber} of {roomVisual.capacity}
                    </span>
                  </div>
                ) : (
                  <p className="text-xs sm:text-sm text-slate-300 mt-2">
                    You are in the merit queue for a <strong>{roomVisual.tierLabel}</strong> (Rank #{profile?.collegeRank || '—'}).
                  </p>
                )}
              </div>

              {/* Annual Fee Card */}
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4 min-w-[185px]">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                  <CreditCard className="w-4 h-4 text-emerald-400" />
                  Annual Hostel Fee
                </div>
                <div className="text-xl font-black text-emerald-400 mt-1">₹57,200</div>
                <div className="text-[11px] text-slate-300 mt-0.5">
                  Includes Room + 4-Time Mess
                </div>
              </div>
            </div>

            {/* Real Database Roommates Section */}
            <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-extrabold uppercase tracking-wider text-amber-400">
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4" />
                  {isAllotted ? 'Your Roommates (Live)' : 'Room Occupancy Tier'}
                </span>
                <span className="text-slate-300">{roomVisual.capacity}-Bed Layout</span>
              </div>

              {isAllotted ? (
                roomVisual.capacity === 1 ? (
                  <p className="text-xs text-emerald-300 font-semibold">
                    Single-occupancy private room — no roommates assigned.
                  </p>
                ) : roommates.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                    {roommates.map((mate, i) => (
                      <div
                        key={i}
                        className="p-2.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs"
                      >
                        <div>
                          <div className="font-bold text-white">{mate.name}</div>
                          <div className="text-slate-400">
                            {mate.branch} • Year {mate.yearOfStudy}
                          </div>
                        </div>
                        {mate.phone && (
                          <span className="inline-flex items-center gap-1 text-amber-300 font-semibold">
                            <Phone className="w-3 h-3" /> {mate.phone}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-300">
                    Other beds in Room {profile.allottedRoomNumber} are currently vacant or awaiting merit allotment.
                  </p>
                )
              ) : (
                <p className="text-xs text-slate-300">
                  Once the Administrator runs Merit Allotment, your exact Room Number, Block, Bed Number, and Roommates will appear here.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* SECTION 1: MAINTENANCE & ROOM CHANGE REQUEST */}
        {activeSection === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-[#111827]/85 backdrop-blur-xl border border-white/10 p-6 rounded-3xl space-y-4">
              <h3 className="text-lg font-extrabold text-amber-400 flex items-center gap-2">
                <Wrench className="w-5 h-5" />
                Maintenance & Room Requests
              </h3>
              <form onSubmit={handleComplaintSubmit} className="space-y-3.5">
                <select
                  value={complaint.category}
                  onChange={(e) => setComplaint({ ...complaint, category: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-[#182136] border border-white/10 text-sm outline-none focus:border-amber-400"
                >
                  <option value="Electrical">Electrical (Fan, Light, Switch)</option>
                  <option value="Wi-Fi & Network">Wi-Fi & Internet</option>
                  <option value="Plumbing & Water">Plumbing & Washroom</option>
                  <option value="Furniture">Bed, Study Desk & Wardrobe</option>
                  <option value="Room Swap / Change">Room Change / Swap Request</option>
                </select>

                <input
                  required
                  placeholder="Request / Issue Title"
                  value={complaint.title}
                  onChange={(e) => setComplaint({ ...complaint, title: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm outline-none focus:border-amber-400"
                />

                <textarea
                  required
                  rows={3}
                  placeholder="Provide details..."
                  value={complaint.description}
                  onChange={(e) => setComplaint({ ...complaint, description: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm outline-none focus:border-amber-400"
                />

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-extrabold py-3 rounded-xl text-sm transition cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Submit to Warden
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-[#111827]/85 backdrop-blur-xl border border-white/10 p-6 rounded-3xl space-y-4">
              <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Bell className="w-5 h-5 text-amber-400" />
                Submitted Tickets & Status
              </h3>

              {complaints.length === 0 ? (
                <p className="text-xs text-slate-400">No maintenance tickets logged yet.</p>
              ) : (
                <div className="space-y-3">
                  {complaints.map((c) => (
                    <div
                      key={c.id}
                      className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-3"
                    >
                      <div>
                        <div className="text-sm font-bold text-white">{c.title}</div>
                        <div className="text-xs text-slate-400 mt-0.5">{c.description}</div>
                      </div>
                      <span
                        className={`px-3.5 py-1 rounded-full text-xs font-extrabold shrink-0 ${
                          c.status === 'RESOLVED'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-amber-400/20 text-amber-300'
                        }`}
                      >
                        {c.status}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* SECTION 2: MESS & FEEDBACK */}
        {activeSection === 'mess' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-6 bg-[#111827]/85 backdrop-blur-xl border border-white/10 p-6 rounded-3xl space-y-4">
              <h3 className="text-lg font-extrabold text-amber-400 flex items-center gap-2">
                <Utensils className="w-5 h-5" />
                Daily Mess Timings & Menu
              </h3>
              <div className="space-y-3 text-sm">
                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                  <div className="text-xs font-extrabold text-amber-300">BREAKFAST (7:30 – 9:00 AM)</div>
                  <p className="text-slate-200 mt-1">Aloo Paratha, Curd, Sprouts & Tea</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                  <div className="text-xs font-extrabold text-emerald-300">LUNCH (12:30 – 2:00 PM)</div>
                  <p className="text-slate-200 mt-1">Jeera Rice, Dal Tadka, Mix Veg, Roti & Salad</p>
                </div>
                <div className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/10">
                  <div className="text-xs font-extrabold text-orange-300">DINNER (8:00 – 9:30 PM)</div>
                  <p className="text-slate-200 mt-1">Paneer / Egg Curry, Roti, Rice & Sweet</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#111827]/85 backdrop-blur-xl border border-white/10 p-6 rounded-3xl space-y-4">
              <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-400" />
                Rate Mess Food Quality
              </h3>
              <form onSubmit={handleMessSubmit} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={messMeal}
                    onChange={(e) => setMessMeal(e.target.value)}
                    className="px-4 py-2.5 rounded-xl bg-[#182136] border border-white/10 text-sm"
                  >
                    <option value="Breakfast">Breakfast</option>
                    <option value="Lunch">Lunch</option>
                    <option value="Evening Snacks">Evening Snacks</option>
                    <option value="Dinner">Dinner</option>
                  </select>
                  <select
                    value={messRating}
                    onChange={(e) => setMessRating(Number(e.target.value))}
                    className="px-4 py-2.5 rounded-xl bg-[#182136] border border-white/10 text-sm"
                  >
                    <option value={5}>★★★★★ (5 - Excellent)</option>
                    <option value={4}>★★★★☆ (4 - Good)</option>
                    <option value={3}>★★★☆☆ (3 - Average)</option>
                    <option value={2}>★★☆☆☆ (2 - Poor)</option>
                    <option value={1}>★☆☆☆☆ (1 - Unhygienic)</option>
                  </select>
                </div>
                <textarea
                  required
                  rows={3}
                  placeholder="Write food quality or hygiene feedback for Warden..."
                  value={messComment}
                  onChange={(e) => setMessComment(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold py-3 rounded-xl text-sm cursor-pointer"
                >
                  Submit Feedback
                </button>
              </form>

              <div className="space-y-2">
                {messHistory.map((item) => (
                  <div key={item.id} className="p-3 rounded-xl bg-white/5 border border-white/10 text-xs">
                    <div className="flex justify-between font-bold text-amber-300">
                      <span>{item.meal}</span>
                      <span>{'★'.repeat(item.rating || 5)}</span>
                    </div>
                    <p className="text-slate-300 mt-1">{item.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SECTION 3: GATE PASS */}
        {activeSection === 'leave' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-[#111827]/85 backdrop-blur-xl border border-white/10 p-6 rounded-3xl space-y-4">
              <h3 className="text-lg font-extrabold text-amber-400 flex items-center gap-2">
                <CalendarClock className="w-5 h-5" />
                Apply for Gate Pass
              </h3>
              <form onSubmit={handleLeaveSubmit} className="space-y-3">
                <input
                  required
                  placeholder="Reason (e.g., Home Visit, Medical)"
                  value={leaveForm.reason}
                  onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">From Date</label>
                    <input
                      type="date"
                      required
                      value={leaveForm.fromDate}
                      onChange={(e) => setLeaveForm({ ...leaveForm, fromDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#182136] border border-white/10 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] text-slate-400 block mb-1">Return Date</label>
                    <input
                      type="date"
                      required
                      value={leaveForm.toDate}
                      onChange={(e) => setLeaveForm({ ...leaveForm, toDate: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#182136] border border-white/10 text-xs"
                    />
                  </div>
                </div>
                <input
                  required
                  pattern="\d{10}"
                  placeholder="Guardian Contact (10-digit)"
                  value={leaveForm.emergencyPhone}
                  onChange={(e) => setLeaveForm({ ...leaveForm, emergencyPhone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <button
                  type="submit"
                  className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold py-3 rounded-xl text-sm cursor-pointer"
                >
                  Submit Gate Pass Request
                </button>
              </form>
            </div>

            <div className="lg:col-span-7 bg-[#111827]/85 backdrop-blur-xl border border-white/10 p-6 rounded-3xl space-y-4">
              <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                Gate Pass Status
              </h3>
              <div className="space-y-3">
                {leaves.map((l) => (
                  <div
                    key={l.id}
                    className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between gap-4"
                  >
                    <div>
                      <div className="font-bold text-sm text-white">{l.reason}</div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        {l.fromDate} → {l.toDate}
                      </div>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                        l.status === 'APPROVED'
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : l.status === 'REJECTED'
                          ? 'bg-rose-500/20 text-rose-300'
                          : 'bg-amber-400/20 text-amber-300'
                      }`}
                    >
                      {l.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SECTION 4: DIGITAL ID CARD */}
        {activeSection === 'idcard' && (
          <div className="max-w-lg mx-auto bg-gradient-to-br from-[#141d33] via-[#0e1526] to-[#080c17] border-2 border-amber-400/40 rounded-3xl p-7 shadow-2xl space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-slate-950 font-black text-2xl flex items-center justify-center">
                  H
                </div>
                <div>
                  <div className="font-black text-base text-white">HostelHub Resident Pass</div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    Verified Biometric Access
                  </div>
                </div>
              </div>
              <QrCode className="w-10 h-10 text-amber-400" />
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-[11px] uppercase text-slate-400 font-bold">Resident Name</div>
                <div className="font-extrabold text-white mt-0.5">
                  {profile?.firstName} {profile?.lastName}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-slate-400 font-bold">Registration No</div>
                <div className="font-extrabold text-white mt-0.5">
                  {profile?.registrationNumber || 'N/A'}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-slate-400 font-bold">Branch & Year</div>
                <div className="font-extrabold text-white mt-0.5">
                  {profile?.branch || 'CSE'} • Year {profile?.yearOfStudy || 1}
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase text-slate-400 font-bold">Allocated Room</div>
                <div className="font-extrabold text-amber-400 mt-0.5">
                  {profile?.allottedRoomNumber
                    ? `${profile.allottedRoomNumber} (${bedNumber})`
                    : 'Merit Queue'}
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-between text-xs text-emerald-200">
              <span className="flex items-center gap-2 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                {profile?.hostelBlock || 'Main Residential Wing'}
              </span>
              <span className="font-extrabold">Rank #{profile?.collegeRank || '—'}</span>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}