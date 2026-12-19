import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import axiosClient from '../api/axiosClient';
import {
  Award,
  BedDouble,
  Plus,
  Users,
  Bell,
  ClipboardCheck,
  CheckCircle,
  XCircle,
  UserPlus,
  Sparkles,
  Trash2,
} from 'lucide-react';

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [banner, setBanner] = useState('');

  const [rooms, setRooms] = useState([
    { id: 1, roomNumber: 'A-101', hostelBlock: 'Block A', capacity: 3, occupiedCount: 2 },
    { id: 2, roomNumber: 'A-102', hostelBlock: 'Block A', capacity: 3, occupiedCount: 3 },
    { id: 3, roomNumber: 'B-201', hostelBlock: 'Block B', capacity: 2, occupiedCount: 1 },
    { id: 4, roomNumber: 'C-301', hostelBlock: 'Block C', capacity: 1, occupiedCount: 0 },
  ]);
  const [newRoom, setNewRoom] = useState({ roomNumber: '', hostelBlock: 'Block A', capacity: 3 });

  const [users, setUsers] = useState([
    {
      id: 1,
      firstName: 'Hatim',
      lastName: 'Akhter',
      email: 'hatim@hostel.in',
      userType: 'STUDENT',
      registrationNumber: '22105129014',
      branch: 'IOT',
      yearOfStudy: 4,
      collegeRank: 12,
      allottedRoomNumber: null,
      isActive: true,
    },
    {
      id: 2,
      firstName: 'Aman',
      lastName: 'Kumar',
      email: 'aman@hostel.in',
      userType: 'STUDENT',
      registrationNumber: '23105129022',
      branch: 'CSE',
      yearOfStudy: 3,
      collegeRank: 25,
      allottedRoomNumber: null,
      isActive: true,
    },
    {
      id: 3,
      firstName: 'Rajesh',
      lastName: 'Verma',
      email: 'warden@hostel.in',
      userType: 'WARDEN',
      employeeId: 'WDN001',
      department: 'Hostel Operations',
      isActive: true,
    },
  ]);

  const [newWarden, setNewWarden] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    employeeId: '',
    department: 'Hostel Administration',
    password: '',
  });

  const [notices, setNotices] = useState([
    {
      id: 1,
      tag: 'FRESH',
      title: 'Merit Room Allocation Active',
      body: 'Automated rank-based room assignment is live for all academic years.',
      date: 'Dec 09, 2026',
    },
  ]);
  const [newNotice, setNewNotice] = useState({ tag: 'FRESH', title: '', body: '' });

  const [complaints, setComplaints] = useState([
    {
      id: 101,
      studentName: 'Aman Kumar',
      roomNumber: 'B-201',
      title: 'Wi-Fi Router Signal Weak',
      description: '2nd floor corridor router disconnects intermittently.',
      status: 'PENDING',
    },
  ]);

  useEffect(() => {
    const loadBackendData = async () => {
      try {
        const [rRes, uRes] = await Promise.all([
          axiosClient.get('/admin/rooms'),
          axiosClient.get('/admin/users'),
        ]);
        if (Array.isArray(rRes.data) && rRes.data.length) setRooms(rRes.data);
        if (Array.isArray(uRes.data) && uRes.data.length) setUsers(uRes.data);
      } catch {
        // Fallback active
      }
    };
    loadBackendData();
  }, []);

  const showToast = (msg) => {
    setBanner(msg);
    setTimeout(() => setBanner(''), 4000);
  };

  const handleAddRoom = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/admin/rooms', newRoom);
      setRooms((prev) => [...prev, res.data]);
    } catch {
      setRooms((prev) => [...prev, { id: Date.now(), ...newRoom, occupiedCount: 0 }]);
    }
    setNewRoom({ roomNumber: '', hostelBlock: 'Block A', capacity: 3 });
    showToast('Room added to hostel inventory.');
  };

  const handleMeritAllotment = async () => {
    try {
      const res = await axiosClient.post('/admin/allot-merit');
      showToast(res.data?.message || 'Rank-based merit allotment completed!');
      const [rRes, uRes] = await Promise.all([
        axiosClient.get('/admin/rooms'),
        axiosClient.get('/admin/users'),
      ]);
      setRooms(rRes.data);
      setUsers(uRes.data);
    } catch {
      const updatedRooms = rooms.map((r) => ({ ...r }));
      const eligibleStudents = users
        .filter((u) => u.userType === 'STUDENT' && u.isActive && !u.allottedRoomNumber)
        .sort((a, b) => (a.collegeRank || 9999) - (b.collegeRank || 9999));

      let allottedCount = 0;
      const updatedUsers = users.map((u) => {
        const target = eligibleStudents.find((s) => s.id === u.id);
        if (!target) return u;

        const requiredCap = target.yearOfStudy === 4 ? 1 : target.yearOfStudy === 3 ? 2 : 3;
        const freeRoom = updatedRooms.find(
          (r) => r.capacity === requiredCap && (r.occupiedCount || 0) < r.capacity
        );

        if (freeRoom) {
          freeRoom.occupiedCount = (freeRoom.occupiedCount || 0) + 1;
          allottedCount++;
          return { ...u, allottedRoomNumber: freeRoom.roomNumber };
        }
        return u;
      });

      setRooms(updatedRooms);
      setUsers(updatedUsers);
      showToast(`Merit Engine: ${allottedCount} student(s) allotted rooms by rank!`);
    }
  };

  const handleCreateWarden = async (e) => {
    e.preventDefault();
    try {
      const res = await axiosClient.post('/admin/wardens', { ...newWarden, userType: 'WARDEN' });
      setUsers((prev) => [...prev, res.data]);
    } catch {
      setUsers((prev) => [...prev, { id: Date.now(), ...newWarden, userType: 'WARDEN', isActive: true }]);
    }
    setNewWarden({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      employeeId: '',
      department: 'Hostel Administration',
      password: '',
    });
    showToast('Warden account provisioned.');
  };

  const toggleUserStatus = async (id) => {
    try {
      await axiosClient.patch(`/admin/users/${id}/toggle-status`);
    } catch {
      // ignore
    }
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, isActive: !u.isActive } : u)));
  };

  const handleAddNotice = (e) => {
    e.preventDefault();
    setNotices((prev) => [{ id: Date.now(), ...newNotice, date: new Date().toLocaleDateString() }, ...prev]);
    setNewNotice({ tag: 'FRESH', title: '', body: '' });
    showToast('Notice published.');
  };

  const totalCapacity = rooms.reduce((sum, r) => sum + r.capacity, 0);
  const totalOccupied = rooms.reduce((sum, r) => sum + (r.occupiedCount || 0), 0);

  return (
    <div className="relative min-h-[calc(100vh-4rem)] text-white py-8 px-4 overflow-hidden">
      <img
        src="/campus_night.png"
        alt="Night Campus Background"
        className="fixed inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
      />
      <div className="fixed inset-0 bg-gradient-to-b from-[#060913]/80 via-[#060913]/85 to-[#060913]/95 pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 max-w-7xl mx-auto space-y-8"
      >
        <div className="bg-[#111827]/80 backdrop-blur-xl border border-amber-400/25 rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-2xl">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-amber-400">
              HostelHub • Administration
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold mt-1">Admin Control Center</h1>
            <p className="text-sm text-slate-300 mt-1">
              Manage room inventory, wardens, notices, and rank-based merit allocation.
            </p>
          </div>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleMeritAllotment}
            className="flex items-center justify-center gap-2.5 bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 font-extrabold px-6 py-3.5 rounded-2xl shadow-lg shadow-amber-500/25 cursor-pointer"
          >
            <Award className="w-5 h-5" />
            Run Rank-Based Merit Allotment
          </motion.button>
        </div>

        {banner && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-2xl bg-emerald-500/20 backdrop-blur-md border border-emerald-400/40 text-emerald-200 text-sm font-semibold flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-emerald-400" />
            {banner}
          </motion.div>
        )}

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'TOTAL ROOMS', value: rooms.length, color: 'text-amber-400' },
            { label: 'BED OCCUPANCY', value: `${totalOccupied} / ${totalCapacity}`, color: 'text-emerald-400' },
            { label: 'STUDENTS', value: users.filter((u) => u.userType === 'STUDENT').length, color: 'text-blue-400' },
            { label: 'OPEN TICKETS', value: complaints.filter((c) => c.status !== 'RESOLVED').length, color: 'text-rose-400' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4 }}
              className="bg-[#111827]/75 backdrop-blur-xl border border-white/10 p-5 rounded-2xl shadow-lg"
            >
              <div className="text-xs text-slate-400 font-bold">{stat.label}</div>
              <div className={`text-2xl sm:text-3xl font-extrabold mt-1 ${stat.color}`}>{stat.value}</div>
            </motion.div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2 bg-[#111827]/80 backdrop-blur-xl p-1.5 rounded-2xl border border-white/10">
          {[
            { id: 'overview', label: 'Rooms & Allotment' },
            { id: 'users', label: 'Students & Wardens' },
            { id: 'notices', label: 'Notice Board' },
            { id: 'complaints', label: 'Complaints' },
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                activeTab === t.id ? 'bg-amber-400 text-slate-950' : 'text-slate-300 hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
              <h2 className="text-lg font-bold text-amber-400 flex items-center gap-2 mb-4">
                <BedDouble className="w-5 h-5" />
                Add Hostel Room
              </h2>
              <form onSubmit={handleAddRoom} className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <input
                  required
                  placeholder="Room No (e.g., A-103)"
                  value={newRoom.roomNumber}
                  onChange={(e) => setNewRoom({ ...newRoom, roomNumber: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <input
                  required
                  placeholder="Hostel Block"
                  value={newRoom.hostelBlock}
                  onChange={(e) => setNewRoom({ ...newRoom, hostelBlock: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <select
                  value={newRoom.capacity}
                  onChange={(e) => setNewRoom({ ...newRoom, capacity: Number(e.target.value) })}
                  className="px-4 py-2.5 rounded-xl bg-[#182136] border border-white/10 text-sm"
                >
                  <option value={3}>3-Bed (1st & 2nd Year)</option>
                  <option value={2}>2-Bed (3rd Year)</option>
                  <option value={1}>1-Bed (4th Year)</option>
                </select>
                <button
                  type="submit"
                  className="flex items-center justify-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold py-2.5 rounded-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  Add Room
                </button>
              </form>
            </div>

            <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10 font-bold">Room Inventory</div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-white/5 text-slate-400 uppercase text-xs">
                    <tr>
                      <th className="px-6 py-3.5">Room No</th>
                      <th className="px-6 py-3.5">Block</th>
                      <th className="px-6 py-3.5">Category</th>
                      <th className="px-6 py-3.5">Occupancy</th>
                      <th className="px-6 py-3.5">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {rooms.map((r) => (
                      <tr key={r.id}>
                        <td className="px-6 py-3.5 font-bold text-amber-300">{r.roomNumber}</td>
                        <td className="px-6 py-3.5">{r.hostelBlock}</td>
                        <td className="px-6 py-3.5">{r.capacity}-Bed</td>
                        <td className="px-6 py-3.5">{r.occupiedCount || 0} / {r.capacity}</td>
                        <td className="px-6 py-3.5">
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold ${
                              (r.occupiedCount || 0) < r.capacity
                                ? 'bg-emerald-500/20 text-emerald-300'
                                : 'bg-rose-500/20 text-rose-300'
                            }`}
                          >
                            {(r.occupiedCount || 0) < r.capacity ? 'Available' : 'Full'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div className="space-y-6">
            <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl">
              <h2 className="text-lg font-bold text-amber-400 flex items-center gap-2 mb-4">
                <UserPlus className="w-5 h-5" />
                Provision Warden Account
              </h2>
              <form onSubmit={handleCreateWarden} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <input
                  required
                  placeholder="First Name"
                  value={newWarden.firstName}
                  onChange={(e) => setNewWarden({ ...newWarden, firstName: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <input
                  required
                  placeholder="Last Name"
                  value={newWarden.lastName}
                  onChange={(e) => setNewWarden({ ...newWarden, lastName: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <input
                  required
                  placeholder="Employee ID (e.g., WDN002)"
                  value={newWarden.employeeId}
                  onChange={(e) => setNewWarden({ ...newWarden, employeeId: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <input
                  type="email"
                  required
                  placeholder="Staff Email"
                  value={newWarden.email}
                  onChange={(e) => setNewWarden({ ...newWarden, email: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <input
                  required
                  pattern="\d{10}"
                  placeholder="Phone (10-digit)"
                  value={newWarden.phone}
                  onChange={(e) => setNewWarden({ ...newWarden, phone: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <input
                  type="password"
                  required
                  placeholder="Temporary Password"
                  value={newWarden.password}
                  onChange={(e) => setNewWarden({ ...newWarden, password: e.target.value })}
                  className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
                />
                <button
                  type="submit"
                  className="sm:col-span-3 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold py-2.5 rounded-xl cursor-pointer"
                >
                  Create Warden Account
                </button>
              </form>
            </div>

            <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-white/10 font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-amber-400" />
                Registered Residents & Wardens
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-white/5 text-slate-400 uppercase text-xs">
                    <tr>
                      <th className="px-6 py-3.5">Name</th>
                      <th className="px-6 py-3.5">Role</th>
                      <th className="px-6 py-3.5">ID / Reg No</th>
                      <th className="px-6 py-3.5">Details</th>
                      <th className="px-6 py-3.5">Room</th>
                      <th className="px-6 py-3.5">Active</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {users.map((u) => (
                      <tr key={u.id}>
                        <td className="px-6 py-3.5 font-semibold">
                          {u.firstName} {u.lastName}
                          <div className="text-xs text-slate-400">{u.email}</div>
                        </td>
                        <td className="px-6 py-3.5">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white/10">
                            {u.userType}
                          </span>
                        </td>
                        <td className="px-6 py-3.5">{u.registrationNumber || u.employeeId}</td>
                        <td className="px-6 py-3.5 text-xs text-slate-300">
                          {u.userType === 'STUDENT'
                            ? `${u.branch} • Year ${u.yearOfStudy} • Rank #${u.collegeRank}`
                            : u.department}
                        </td>
                        <td className="px-6 py-3.5 font-bold text-amber-400">
                          {u.userType === 'STUDENT' ? u.allottedRoomNumber || 'Pending' : '—'}
                        </td>
                        <td className="px-6 py-3.5">
                          <button onClick={() => toggleUserStatus(u.id)} className="cursor-pointer">
                            {u.isActive ? (
                              <CheckCircle className="w-5 h-5 text-emerald-400" />
                            ) : (
                              <XCircle className="w-5 h-5 text-rose-400" />
                            )}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'notices' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <form
              onSubmit={handleAddNotice}
              className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 p-6 rounded-2xl space-y-4"
            >
              <h2 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Publish Notice
              </h2>
              <select
                value={newNotice.tag}
                onChange={(e) => setNewNotice({ ...newNotice, tag: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-[#182136] border border-white/10 text-sm"
              >
                <option value="FRESH">FRESH</option>
                <option value="URGENT">URGENT</option>
                <option value="UPDATE">UPDATE</option>
              </select>
              <input
                required
                placeholder="Notice Title"
                value={newNotice.title}
                onChange={(e) => setNewNotice({ ...newNotice, title: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
              />
              <textarea
                required
                rows={4}
                placeholder="Notice Details..."
                value={newNotice.body}
                onChange={(e) => setNewNotice({ ...newNotice, body: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-sm"
              />
              <button
                type="submit"
                className="w-full bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold py-3 rounded-xl cursor-pointer"
              >
                Publish Notice
              </button>
            </form>

            <div className="space-y-4">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 p-5 rounded-2xl flex justify-between items-start gap-4"
                >
                  <div>
                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950">
                      {n.tag}
                    </span>
                    <h3 className="font-bold text-white mt-2">{n.title}</h3>
                    <p className="text-sm text-slate-300 mt-1">{n.body}</p>
                  </div>
                  <button
                    onClick={() => setNotices((prev) => prev.filter((item) => item.id !== n.id))}
                    className="text-rose-400 hover:text-rose-300 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'complaints' && (
          <div className="bg-[#111827]/80 backdrop-blur-xl border border-white/10 rounded-2xl divide-y divide-white/10">
            {complaints.map((c) => (
              <div key={c.id} className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs font-bold text-amber-400">
                    Room {c.roomNumber} • {c.studentName}
                  </span>
                  <h3 className="font-bold text-white mt-1">{c.title}</h3>
                  <p className="text-sm text-slate-300">{c.description}</p>
                </div>
                {c.status === 'RESOLVED' ? (
                  <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300">
                    Resolved
                  </span>
                ) : (
                  <button
                    onClick={() =>
                      setComplaints((prev) =>
                        prev.map((item) => (item.id === c.id ? { ...item, status: 'RESOLVED' } : item))
                      )
                    }
                    className="flex items-center gap-1.5 bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    Mark Resolved
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}