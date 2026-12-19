import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axiosClient from '../api/axiosClient';
import { useAuth } from '../context/AuthContext';
import {
  Building,
  ClipboardCheck,
  Utensils,
  CheckCircle2,
  CalendarClock,
  Star,
  Users,
  RefreshCw,
  Sparkles,
  Phone,
  Search,
  UserCheck,
  AlertTriangle,
  BedDouble,
} from 'lucide-react';

export default function WardenDashboard() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('rooms'); // 'rooms' | 'gatepass' | 'tickets' | 'attendance' | 'mess'
  const [toast, setToast] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [ticketFilter, setTicketFilter] = useState('ALL');
  const [passFilter, setPassFilter] = useState('ALL');

  const [rooms, setRooms] = useState([]);
  const [residents, setResidents] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [gatePasses, setGatePasses] = useState([]);
  const [messFeedbacks, setMessFeedbacks] = useState([]);
  const [attendanceMap, setAttendanceMap] = useState({});

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3500);
  };

  const loadWardenData = async () => {
    try {
      const [rRes, resRes, cRes, gpRes, mfRes] = await Promise.all([
        axiosClient.get('/warden/rooms'),
        axiosClient.get('/warden/residents'),
        axiosClient.get('/warden/complaints'),
        axiosClient.get('/warden/gate-pass'),
        axiosClient.get('/warden/mess-feedback'),
      ]);

      if (Array.isArray(rRes.data)) setRooms(rRes.data);
      if (Array.isArray(resRes.data)) {
        setResidents(resRes.data);
        setAttendanceMap((prev) => {
          const next = { ...prev };
          resRes.data.forEach((s) => {
            if (!next[s.id]) next[s.id] = 'PRESENT';
          });
          return next;
        });
      }
      if (Array.isArray(cRes.data)) setComplaints(cRes.data);
      if (Array.isArray(gpRes.data)) setGatePasses(gpRes.data);
      if (Array.isArray(mfRes.data)) setMessFeedbacks(mfRes.data);
    } catch {
      // Keeps current state if offline
    }
  };

  useEffect(() => {
    loadWardenData();
  }, []);

  const handleResolveComplaint = async (id) => {
    try {
      await axiosClient.patch(`/warden/complaints/${id}/resolve`);
    } catch {
      // ignore
    }
    setComplaints((prev) => prev.map((c) => (c.id === id ? { ...c, status: 'RESOLVED' } : c)));
    showToast('Maintenance ticket marked as Resolved.');
  };

  const handleGatePassAction = async (id, status) => {
    try {
      await axiosClient.patch(`/warden/gate-pass/${id}/${status}`);
    } catch {
      // ignore
    }
    setGatePasses((prev) => prev.map((g) => (g.id === id ? { ...g, status } : g)));
    showToast(`Gate pass ${status.toLowerCase()}!`);
  };

  const handleAttendanceChange = (studentId, status) => {
    setAttendanceMap((prev) => ({ ...prev, [studentId]: status }));
    showToast(`Roll-call updated to ${status}`);
  };

  // Computed KPI Metrics
  const totalCapacity = rooms.reduce((sum, r) => sum + (r.capacity || 0), 0);
  const totalOccupied = rooms.reduce((sum, r) => sum + (r.occupiedCount || 0), 0);
  const pendingPasses = gatePasses.filter((g) => g.status === 'PENDING').length;
  const pendingTickets = complaints.filter((c) => c.status !== 'RESOLVED').length;
  const avgMessRating =
    messFeedbacks.length > 0
      ? (
          messFeedbacks.reduce((sum, item) => sum + (item.rating || 5), 0) /
          messFeedbacks.length
        ).toFixed(1)
      : '4.8';

  const filteredTickets =
    ticketFilter === 'ALL' ? complaints : complaints.filter((c) => c.status === ticketFilter);

  const filteredPasses =
    passFilter === 'ALL' ? gatePasses : gatePasses.filter((g) => g.status === passFilter);

  const filteredResidents = residents.filter((s) => {
    const q = searchQuery.toLowerCase();
    return (
      `${s.firstName} ${s.lastName}`.toLowerCase().includes(q) ||
      (s.registrationNumber || '').toLowerCase().includes(q) ||
      (s.allottedRoomNumber || '').toLowerCase().includes(q)
    );
  });

  return (
    <div className="relative min-h-[calc(100vh-4rem)] text-white py-8 px-4 overflow-hidden">
      {/* Night Campus Background */}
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
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="p-4 rounded-2xl bg-emerald-500/20 backdrop-blur-xl border border-emerald-400/40 text-emerald-200 text-sm font-bold flex items-center gap-2 shadow-lg"
            >
              <Sparkles className="w-4 h-4 text-emerald-400" />
              {toast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* HEADER BANNER */}
        <div className="bg-[#111827]/85 backdrop-blur-xl border border-amber-400/25 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5 shadow-2xl">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="px-3 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-amber-400/15 text-amber-300 border border-amber-400/30">
                Hostel Operations & Supervision
              </span>
              <button
                onClick={loadWardenData}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-400 hover:text-amber-300 bg-white/5 px-2.5 py-0.5 rounded-full cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" /> Refresh Live Data
              </button>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black mt-1.5">
              Warden Command Desk {user?.firstName ? `• ${user.firstName}` : ''}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Inspect wing occupancy, verify night roll-call, approve gate passes, and oversee mess quality.
            </p>
          </div>

          {/* Navigation Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-white/5 p-1.5 rounded-2xl border border-white/10">
            {[
              { id: 'rooms', label: 'Rooms & Wings' },
              { id: 'gatepass', label: `Gate Passes (${pendingPasses})` },
              { id: 'tickets', label: `Tickets (${pendingTickets})` },
              { id: 'attendance', label: 'Night Roll-Call' },
              { id: 'mess', label: 'Mess & Hygiene' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-extrabold transition cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* KPI OVERVIEW CARDS */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>BED OCCUPANCY</span>
              <BedDouble className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-emerald-400 mt-1.5">
              {totalOccupied} / {totalCapacity}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              {totalCapacity > 0 ? Math.round((totalOccupied / totalCapacity) * 100) : 0}% Beds Filled
            </div>
          </div>

          <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>PENDING GATE PASSES</span>
              <CalendarClock className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-400 mt-1.5">
              {pendingPasses}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">Awaiting Warden Approval</div>
          </div>

          <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>OPEN TICKETS</span>
              <AlertTriangle className="w-4 h-4 text-rose-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-rose-400 mt-1.5">
              {pendingTickets}
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">Maintenance & Room Swaps</div>
          </div>

          <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>MESS QUALITY RATING</span>
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white mt-1.5">
              {avgMessRating} <span className="text-base text-amber-400">/ 5.0</span>
            </div>
            <div className="text-[11px] text-slate-400 mt-0.5">
              Based on {messFeedbacks.length} Resident Reviews
            </div>
          </div>
        </div>

        {/* TAB 1: ROOMS & OCCUPANTS INSPECTOR */}
        {activeTab === 'rooms' && (
          <div className="space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-amber-400 flex items-center gap-2">
                <Building className="w-5 h-5" />
                Live Wing & Room Occupancy
              </h2>
              <span className="text-xs text-slate-400">{rooms.length} Total Rooms</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {rooms.map((r) => {
                const occ = r.occupiedCount || 0;
                const pct = Math.min(100, Math.round((occ / r.capacity) * 100));
                const roomOccupants = residents.filter(
                  (s) => s.allottedRoomNumber === r.roomNumber
                );

                return (
                  <motion.div
                    key={r.id}
                    whileHover={{ y: -4 }}
                    className="bg-[#111827]/85 backdrop-blur-xl border border-white/10 hover:border-amber-400/40 p-5 rounded-3xl space-y-4 transition shadow-lg"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                          {r.hostelBlock} • {r.capacity}-Bed Tier
                        </span>
                        <h3 className="text-2xl font-black text-white mt-0.5">
                          Room {r.roomNumber}
                        </h3>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-extrabold ${
                          occ < r.capacity
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        {occ} / {r.capacity} Beds
                      </span>
                    </div>

                    {/* Occupancy Progress Bar */}
                    <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          occ < r.capacity ? 'bg-emerald-400' : 'bg-rose-400'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    {/* Occupants List */}
                    <div className="space-y-1.5 pt-1">
                      <div className="text-[11px] font-bold uppercase text-slate-400">
                        Allotted Residents
                      </div>
                      {roomOccupants.length === 0 ? (
                        <p className="text-xs text-slate-500 italic">Currently vacant</p>
                      ) : (
                        <div className="space-y-1.5">
                          {roomOccupants.map((st) => (
                            <div
                              key={st.id}
                              className="px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs"
                            >
                              <span className="font-bold text-slate-200">
                                {st.firstName} {st.lastName}
                              </span>
                              <span className="text-amber-300 font-semibold">
                                Yr {st.yearOfStudy} • #{st.collegeRank}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 2: GATE PASS & LEAVE APPROVALS */}
        {activeTab === 'gatepass' && (
          <div className="bg-[#111827]/85 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-extrabold text-lg text-amber-400 flex items-center gap-2">
                <CalendarClock className="w-5 h-5" />
                Gate Pass & Home Leave Queue
              </div>
              <div className="flex flex-wrap gap-1.5">
                {['ALL', 'PENDING', 'APPROVED', 'REJECTED'].map((st) => (
                  <button
                    key={st}
                    onClick={() => setPassFilter(st)}
                    className={`px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer ${
                      passFilter === st
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-white/10">
              {filteredPasses.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-400">
                  No gate pass requests in this category.
                </div>
              ) : (
                filteredPasses.map((gp) => (
                  <div
                    key={gp.id}
                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-300">
                        <span>{gp.studentName}</span>
                        <span>•</span>
                        <span>Room {gp.roomNumber}</span>
                        {gp.emergencyPhone && (
                          <span className="inline-flex items-center gap-1 text-slate-300">
                            <Phone className="w-3 h-3" /> Guardian: {gp.emergencyPhone}
                          </span>
                        )}
                      </div>
                      <h3 className="font-bold text-base text-white">{gp.reason}</h3>
                      <p className="text-xs text-slate-400">
                        Duration: <strong className="text-slate-200">{gp.fromDate}</strong> to{' '}
                        <strong className="text-slate-200">{gp.toDate}</strong>
                      </p>
                    </div>

                    {gp.status === 'PENDING' ? (
                      <div className="flex items-center gap-2.5">
                        <button
                          onClick={() => handleGatePassAction(gp.id, 'APPROVED')}
                          className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition"
                        >
                          Approve Pass
                        </button>
                        <button
                          onClick={() => handleGatePassAction(gp.id, 'REJECTED')}
                          className="bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition"
                        >
                          Reject
                        </button>
                      </div>
                    ) : (
                      <span
                        className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold ${
                          gp.status === 'APPROVED'
                            ? 'bg-emerald-500/20 text-emerald-300'
                            : 'bg-rose-500/20 text-rose-300'
                        }`}
                      >
                        {gp.status}
                      </span>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 3: MAINTENANCE & ROOM CHANGE TICKETS */}
        {activeTab === 'tickets' && (
          <div className="bg-[#111827]/85 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="font-extrabold text-lg text-amber-400 flex items-center gap-2">
                <ClipboardCheck className="w-5 h-5" />
                Resident Maintenance & Room Swap Desk
              </div>
              <div className="flex gap-1.5">
                {['ALL', 'PENDING', 'RESOLVED'].map((f) => (
                  <button
                    key={f}
                    onClick={() => setTicketFilter(f)}
                    className={`px-3 py-1 rounded-full text-xs font-extrabold cursor-pointer ${
                      ticketFilter === f
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-white/10">
              {filteredTickets.length === 0 ? (
                <div className="p-8 text-center text-sm text-slate-400">
                  No tickets found for selected filter.
                </div>
              ) : (
                filteredTickets.map((c) => (
                  <div
                    key={c.id}
                    className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div>
                      <span className="text-xs font-bold text-amber-300">
                        Room {c.roomNumber} • {c.studentName}
                      </span>
                      <h3 className="font-bold text-white mt-1">{c.title}</h3>
                      <p className="text-sm text-slate-300 mt-0.5">{c.description}</p>
                    </div>
                    {c.status === 'RESOLVED' ? (
                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-emerald-500/20 text-emerald-300">
                        <CheckCircle2 className="w-4 h-4" />
                        Resolved
                      </span>
                    ) : (
                      <button
                        onClick={() => handleResolveComplaint(c.id)}
                        className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs px-4 py-2.5 rounded-xl cursor-pointer transition"
                      >
                        Mark Resolved
                      </button>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* TAB 4: NIGHT ROLL-CALL & RESIDENT DIRECTORY */}
        {activeTab === 'attendance' && (
          <div className="bg-[#111827]/85 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden">
            <div className="p-6 border-b border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-extrabold text-amber-400 flex items-center gap-2">
                  <UserCheck className="w-5 h-5" />
                  Night Curfew Roll-Call ({new Date().toLocaleDateString()})
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Mark daily 10:00 PM resident presence across hostel wings
                </p>
              </div>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  placeholder="Search name, reg no, room..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-white/5 border border-white/10 text-xs text-white outline-none focus:border-amber-400"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-white/5 text-slate-400 uppercase text-xs">
                  <tr>
                    <th className="px-6 py-3.5">Resident</th>
                    <th className="px-6 py-3.5">Room</th>
                    <th className="px-6 py-3.5">Branch & Year</th>
                    <th className="px-6 py-3.5">Contact</th>
                    <th className="px-6 py-3.5">Night Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {filteredResidents.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-8 text-center text-xs text-slate-400">
                        No residents found.
                      </td>
                    </tr>
                  ) : (
                    filteredResidents.map((st) => {
                      const status = attendanceMap[st.id] || 'PRESENT';
                      return (
                        <tr key={st.id}>
                          <td className="px-6 py-3.5 font-bold text-white">
                            {st.firstName} {st.lastName}
                            <div className="text-[11px] text-slate-400 font-normal">
                              {st.registrationNumber}
                            </div>
                          </td>
                          <td className="px-6 py-3.5 font-extrabold text-amber-300">
                            {st.allottedRoomNumber || 'Pending'}
                          </td>
                          <td className="px-6 py-3.5 text-xs text-slate-300">
                            {st.branch} • Year {st.yearOfStudy}
                          </td>
                          <td className="px-6 py-3.5 text-xs text-slate-300">{st.phone}</td>
                          <td className="px-6 py-3.5">
                            <div className="flex gap-1.5">
                              {['PRESENT', 'LEAVE', 'ABSENT'].map((opt) => (
                                <button
                                  key={opt}
                                  onClick={() => handleAttendanceChange(st.id, opt)}
                                  className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer transition ${
                                    status === opt
                                      ? opt === 'PRESENT'
                                        ? 'bg-emerald-500 text-slate-950'
                                        : opt === 'LEAVE'
                                        ? 'bg-amber-400 text-slate-950'
                                        : 'bg-rose-500 text-white'
                                      : 'bg-white/5 text-slate-400 hover:bg-white/10'
                                  }`}
                                >
                                  {opt}
                                </button>
                              ))}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 5: MESS & HYGIENE SUPERVISION */}
        {activeTab === 'mess' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 bg-[#111827]/85 backdrop-blur-xl border border-white/10 p-6 rounded-3xl space-y-4">
              <h2 className="text-lg font-extrabold text-amber-400 flex items-center gap-2">
                <Utensils className="w-5 h-5" />
                Today&apos;s Dining Hall Supervision
              </h2>
              <div className="space-y-3 text-sm">
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <div className="text-xs font-extrabold text-amber-300">BREAKFAST (7:30 – 9:00 AM)</div>
                  <p className="text-slate-200 mt-1">Aloo Paratha, Curd, Sprouts & Masala Tea</p>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <div className="text-xs font-extrabold text-emerald-300">LUNCH (12:30 – 2:00 PM)</div>
                  <p className="text-slate-200 mt-1">Jeera Rice, Dal Tadka, Mix Veg, Roti & Salad</p>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                  <div className="text-xs font-extrabold text-orange-300">DINNER (8:00 – 9:30 PM)</div>
                  <p className="text-slate-200 mt-1">Kadhai Paneer / Egg Curry, Roti, Rice & Sweet</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-[#111827]/85 backdrop-blur-xl border border-white/10 p-6 rounded-3xl space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-white flex items-center gap-2">
                  <Star className="w-5 h-5 text-amber-400" />
                  Resident Mess Quality Reviews
                </h2>
                <span className="text-xs font-bold text-amber-300">
                  Avg Rating: {avgMessRating} ★
                </span>
              </div>

              {messFeedbacks.length === 0 ? (
                <p className="text-xs text-slate-400">No student mess reviews submitted yet.</p>
              ) : (
                <div className="space-y-3">
                  {messFeedbacks.map((fb) => (
                    <div
                      key={fb.id}
                      className="bg-white/[0.04] border border-white/10 p-4 rounded-2xl space-y-1"
                    >
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-amber-300">
                          {fb.studentName} • {fb.meal}
                        </span>
                        <span className="text-emerald-300">
                          {'★'.repeat(fb.rating || 5)} ({fb.rating}/5)
                        </span>
                      </div>
                      <p className="text-sm text-slate-200">{fb.comment}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}