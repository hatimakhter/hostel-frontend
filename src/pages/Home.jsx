import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
  BedDouble,
  Utensils,
  Headphones,
  Dumbbell,
  Bell,
  MapPin,
  Phone,
  ArrowRight,
  ArrowDown,
  Award,
  ShieldCheck,
  Camera,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  X,
  Maximize2,
  Users,
  Clock,
  CreditCard,
  Zap,
  Droplets,
  BookOpen,
  Shirt,
  Cctv,
  FileCheck2,
  Coffee,
} from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay: i * 0.06, ease: 'easeOut' },
  }),
};

// Exact filenames from public/ folder: tirpleRoom.png, doubleRoom.png, singleRoom.png
const roomTiers = [
  {
    id: 'tier-1',
    yearLabel: '1st & 2nd Year',
    title: 'Triple Occupancy Suite (3-Bed)',
    badge: 'Foundation Wing',
    capacity: '3 Residents / Room',
    image: '/tirpleRoom.png',
    imageAlt: 'Triple Occupancy Hostel Room with 3 Beds, Study Desks & Wardrobes',
    description:
      'Spacious, well-ventilated rooms furnished with three individual beds, dedicated study desks, bookshelves, and lockable wardrobes.',
    perks: [
      '3 separate single beds, study tables, chairs & bookshelves',
      'Individual full-height lockable wardrobes for every resident',
      'High-speed dual-band Wi-Fi & 24/7 inverter/generator backup',
      'Allotted strictly by merit rank order',
    ],
  },
  {
    id: 'tier-2',
    yearLabel: '3rd Year',
    title: 'Double Occupancy Executive (2-Bed)',
    badge: 'Senior Wing',
    capacity: '2 Residents / Room',
    image: '/doubleRoom.png',
    imageAlt: 'Double Occupancy Hostel Room with 2 Beds, Study Desks & Wardrobes',
    description:
      'Balanced privacy and peer collaboration tailored for pre-final year students working on projects, coding, and internships.',
    perks: [
      '2 comfortable beds with twin ergonomic study workstations',
      'Spacious dual wardrobes & overhead storage racks',
      'Large cross-ventilated windows with natural daylight',
      'Priority floor assignment by merit rank',
    ],
  },
  {
    id: 'tier-3',
    yearLabel: '4th Year',
    title: 'Single Occupancy Studio (1-Bed)',
    badge: 'Final Year Wing',
    capacity: '1 Resident / Room',
    image: '/singleRoom.png',
    imageAlt: 'Single Occupancy Hostel Room with Bed, Study Desk & Wardrobe',
    description:
      'Quiet, private single-occupancy rooms engineered for final-year research, placement interviews, and focused preparation.',
    perks: [
      'Complete acoustic privacy for online interviews & late-night study',
      'Dedicated study desk, chair, bookshelf & large wardrobe',
      'High-speed LAN/Wi-Fi port & personal power outlets',
      'Top merit rank priority allotment',
    ],
  },
];

const features = [
  {
    icon: BedDouble,
    title: 'Merit-Based Room Engine',
    desc: 'Zero manual bias—rooms are allotted automatically based on academic year tiers and verified merit rank.',
    accent: 'text-amber-400',
    borderHover: 'hover:border-amber-400/40',
  },
  {
    icon: Utensils,
    title: 'Hygienic Mess & Dining',
    desc: 'Nutritious 4-time meal plan (Breakfast, Lunch, Evening Tea & Dinner) with student mess committee quality checks.',
    accent: 'text-emerald-400',
    borderHover: 'hover:border-emerald-400/40',
  },
  {
    icon: Headphones,
    title: '24/7 Digital Concierge',
    desc: 'Raise electrical, Wi-Fi, carpentry, or plumbing tickets online and track real-time warden resolution.',
    accent: 'text-purple-400',
    borderHover: 'hover:border-purple-400/40',
  },
  {
    icon: Zap,
    title: '24/7 Power Backup & Solar',
    desc: 'Uninterrupted electricity with automatic generator changeover and solar water heaters in winter.',
    accent: 'text-yellow-400',
    borderHover: 'hover:border-yellow-400/40',
  },
  {
    icon: Droplets,
    title: 'RO + UV Purified Water',
    desc: 'Multi-stage RO water coolers installed on every floor with regular TDS and hygiene testing.',
    accent: 'text-sky-400',
    borderHover: 'hover:border-sky-400/40',
  },
  {
    icon: Cctv,
    title: '24/7 CCTV & Biometric Gate',
    desc: 'Round-the-clock security guards, corridor CCTV surveillance, and digital entry/exit & visitor logs.',
    accent: 'text-rose-400',
    borderHover: 'hover:border-rose-400/40',
  },
  {
    icon: BookOpen,
    title: 'Quiet Reading & Study Hall',
    desc: 'Air-cooled common reading room open late hours for exam preparation and group discussions.',
    accent: 'text-indigo-400',
    borderHover: 'hover:border-indigo-400/40',
  },
  {
    icon: Shirt,
    title: 'Laundry & Daily Housekeeping',
    desc: 'Daily corridor/washroom sanitization and dedicated washing & drying zones on every wing.',
    accent: 'text-teal-400',
    borderHover: 'hover:border-teal-400/40',
  },
  {
    icon: Dumbbell,
    title: 'Sports & Medical First-Aid',
    desc: 'Outdoor volleyball court, indoor games room, and 24/7 first-aid & ambulance tie-up.',
    accent: 'text-orange-400',
    borderHover: 'hover:border-orange-400/40',
  },
];

const messTimings = [
  {
    meal: 'Breakfast',
    time: '07:30 AM – 09:00 AM',
    items: 'Stuffed Paratha / Poha / Idli-Sambar, Curd, Sprouts & Tea/Milk',
  },
  {
    meal: 'Lunch',
    time: '12:30 PM – 02:00 PM',
    items: 'Steamed Rice, Dal Tadka, Seasonal Sabzi, Roti, Papad & Salad',
  },
  {
    meal: 'Evening Snacks',
    time: '05:00 PM – 06:00 PM',
    items: 'Samosa / Sandwich / Pakora / Maggi with Masala Tea',
  },
  {
    meal: 'Dinner',
    time: '08:00 PM – 09:30 PM',
    items: 'Roti, Jeera Rice, Dal Fry, Paneer / Egg Curry & Weekly Sweet',
  },
];

const weeklyMenu = {
  Monday: {
    breakfast: 'Aloo Paratha, Curd, Pickle & Tea',
    lunch: 'Rajma Masala, Jeera Rice, Roti & Boondi Raita',
    dinner: 'Mix Veg, Dal Fry, Roti, Rice & Gulab Jamun',
  },
  Tuesday: {
    breakfast: 'Idli, Vada, Sambar, Coconut Chutney & Coffee',
    lunch: 'Chole Bhature / Puri, Pulao & Green Salad',
    dinner: 'Kadhai Paneer / Egg Curry, Roti & Steamed Rice',
  },
  Wednesday: {
    breakfast: 'Poha, Jalebi, Boiled Sprouts & Tea',
    lunch: 'Arhar Dal Tadka, Aloo Gobhi, Roti & Rice',
    dinner: 'Shahi Paneer / Chicken Curry, Naan/Roti & Rice',
  },
  Thursday: {
    breakfast: 'Paneer / Onion Uttapam, Sambar & Tea',
    lunch: 'Kadhi Pakora, Bhindi Fry, Roti & Rice',
    dinner: 'Dal Makhani, Aloo Jeera, Roti, Rice & Kheer',
  },
  Friday: {
    breakfast: 'Chana Masala, Poori & Masala Tea',
    lunch: 'Veg Biryani, Mirchi Salan, Raita & Papad',
    dinner: 'Matar Paneer / Egg Bhurji, Roti & Rice',
  },
  Saturday: {
    breakfast: 'Bread Butter, Omelette / Cutlet & Milk/Tea',
    lunch: 'Moong Dal, Lauki Kofta, Roti & Steamed Rice',
    dinner: 'Khichdi, Chokha, Papad, Pickle & Curd',
  },
  Sunday: {
    breakfast: 'Masala Dosa, Sambar, Chutney & Coffee',
    lunch: 'Special Thali (Paneer, Dal, Pulao, Puri & Sweet)',
    dinner: 'Light Roti, Seasonal Veg, Dal & Ice Cream',
  },
};

const hostelRules = [
  'Biometric / Digital Register entry mandatory before 10:00 PM curfew.',
  'Visitors and parents are permitted only in the designated Visitor Lounge (9:00 AM – 6:00 PM).',
  'Zero-tolerance policy towards ragging, smoking, alcohol, and unauthorized electrical heaters.',
  'Night leave or home-visit pass requires prior online approval from the Hostel Warden.',
];

const notices = [
  {
    id: 1,
    tag: 'FRESH',
    tagColor: 'bg-amber-400 text-slate-950',
    title: 'Merit Room Allocation Open for New Session',
    date: 'Active Now',
    body: '1st & 2nd Year (3-Bed), 3rd Year (2-Bed), and 4th Year (1-Bed) rooms are allotted automatically by merit rank.',
  },
  {
    id: 2,
    tag: 'URGENT',
    tagColor: 'bg-rose-500 text-white',
    title: 'Annual Hostel & Mess Fee Schedule',
    date: 'Finance Desk',
    body: 'Annual residential and dining fee (₹57,200) must be cleared before the semester due date.',
  },
  {
    id: 3,
    tag: 'UPDATE',
    tagColor: 'bg-emerald-400 text-slate-950',
    title: 'Revised Weekly Dining Menu & Hygiene Audit',
    date: 'Mess Committee',
    body: 'Updated 4-meal weekly menu with seasonal dishes and student feedback rating is now active.',
  },
];

const campusPhotos = [
  {
    src: '/hostel_front.png',
    label: 'Main Residential Wing',
    sub: 'Multi-story ventilated blocks with modern architecture',
  },
  {
    src: '/hostel_court.png',
    label: 'Volleyball Court & Courtyard',
    sub: 'Dedicated outdoor sports arena & landscaped lawns',
  },
  {
    src: '/campus_aerial.png',
    label: 'Aerial Campus Overview',
    sub: 'Green surroundings with spacious residential towers',
  },
  {
    src: '/campus_night.png',
    label: 'Illuminated Night View',
    sub: '24/7 well-lit pathways and secure perimeter',
  },
];

const faqs = [
  {
    q: 'How does the automated room allotment work?',
    a: 'Students register with their academic year and merit rank. When the Administrator triggers the Merit Engine, 1st/2nd year students are assigned 3-bed rooms, 3rd year students get 2-bed rooms, and 4th year students receive 1-bed rooms strictly in rank order.',
  },
  {
    q: 'What is included in the ₹57,200 annual hostel fee?',
    a: 'The annual fee covers room accommodation, electricity, power backup, RO water, high-speed Wi-Fi, 24/7 security, and 4-time daily mess meals (Breakfast, Lunch, Evening Snacks, and Dinner).',
  },
  {
    q: 'How is mess food quality monitored?',
    a: 'A student-elected Mess Committee inspects kitchen hygiene and raw ingredients weekly, and residents can submit direct dining feedback through their dashboard.',
  },
  {
    q: 'How can I report a maintenance issue in my room?',
    a: 'Log in to your Student Dashboard, open the My Room & Tickets section, submit your issue title and description, and track its live status until resolved by the Warden.',
  },
];

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const [selectedTier, setSelectedTier] = useState(roomTiers[0]);
  const [selectedDay, setSelectedDay] = useState('Monday');
  const [noticeFilter, setNoticeFilter] = useState('ALL');
  const [lightboxImg, setLightboxImg] = useState(null);
  const [openFaq, setOpenFaq] = useState(0);
  const [supportSent, setSupportSent] = useState(false);

  const dashboardRoute = () => {
    const role = user?.userType?.toUpperCase();
    if (role === 'ADMIN') return '/admin';
    if (role === 'WARDEN') return '/warden';
    return '/student';
  };

  const filteredNotices =
    noticeFilter === 'ALL' ? notices : notices.filter((n) => n.tag === noticeFilter);

  return (
    <div className="bg-[#060913] text-white scroll-smooth overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section
        id="home"
        className="relative min-h-[650px] flex items-center justify-center px-4 py-20 overflow-hidden"
      >
        <motion.img
          initial={{ scale: 1.07 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
          src="/campus_night.png"
          alt="Hostel Campus Night View"
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#060913]/70 via-[#060913]/65 to-[#060913]" />

        <div className="relative z-10 max-w-6xl mx-auto w-full text-center space-y-7">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-widest uppercase bg-amber-400/15 text-amber-300 border border-amber-400/30 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5" />
              Next-Gen Campus Living
            </span>
          </motion.div>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.1]"
          >
            Modern{' '}
            <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
              Hostel Living
            </span>
            <span className="block text-2xl sm:text-4xl lg:text-5xl font-extrabold text-slate-200 mt-2">
              Simplified & Transparent
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="text-slate-300 max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed"
          >
            Automated merit-based room allotment, hygienic 4-meal dining, 24/7 security & power backup, and instant digital maintenance—built for residents and staff.
          </motion.p>

          <motion.div
            custom={3}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="flex flex-wrap items-center justify-center gap-4 pt-2"
          >
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                to={isAuthenticated ? dashboardRoute() : '/auth'}
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-extrabold px-8 py-4 rounded-full shadow-xl shadow-amber-500/25 transition"
              >
                {isAuthenticated ? 'Open Your Dashboard' : 'Resident & Staff Portal'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <a
                href="#rules"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/20 text-white font-semibold px-7 py-4 rounded-full transition"
              >
                Tour Rooms & Mess
                <ArrowDown className="w-4 h-4" />
              </a>
            </motion.div>
          </motion.div>

          {/* Key Highlights Strip */}
          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-4xl mx-auto pt-8"
          >
            {[
              { icon: Users, label: 'Room Tiers', value: '1, 2 & 3 Bed' },
              { icon: Award, label: 'Allotment', value: '100% Merit-Based' },
              { icon: Utensils, label: 'Mess Dining', value: '4 Meals / Day' },
              { icon: CreditCard, label: 'Annual Fee', value: '₹57,200 / Yr' },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="bg-[#0d1424]/80 backdrop-blur-xl border border-white/10 rounded-2xl p-4 text-left flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-400/15 text-amber-400 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-slate-400 font-bold">
                      {item.label}
                    </div>
                    <div className="text-sm sm:text-base font-extrabold text-white">{item.value}</div>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* 2. INTERACTIVE ROOM TIERS WITH REAL ROOM INTERIOR PHOTOS */}
      <section id="rules" className="max-w-7xl mx-auto px-4 py-20 space-y-10">
        <div className="text-center space-y-3">
          <span className="px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-amber-400/15 text-amber-300 border border-amber-400/30">
            Smart Allotment & Room Tour
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold">
            Academic Year <span className="text-amber-400">Room Tiers</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
            Switch tabs below to inspect actual room layouts, furniture, and merit-based allocation rules.
          </p>
        </div>

        {/* Interactive Pill Selector */}
        <div className="flex flex-wrap justify-center gap-3">
          {roomTiers.map((tier) => {
            const active = selectedTier.id === tier.id;
            return (
              <button
                key={tier.id}
                onClick={() => setSelectedTier(tier)}
                className={`px-6 py-3 rounded-2xl text-sm font-extrabold transition cursor-pointer border ${
                  active
                    ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 border-transparent shadow-lg shadow-amber-500/20'
                    : 'bg-[#0e1526] text-slate-300 border-white/10 hover:border-amber-400/40'
                }`}
              >
                {tier.yearLabel}
              </button>
            );
          })}
        </div>

        {/* Selected Tier Detail + Room Image Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTier.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -14 }}
            transition={{ duration: 0.25 }}
            className="bg-gradient-to-br from-[#10182b] via-[#0c1220] to-[#090e1a] border border-white/15 rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl"
          >
            {/* Room Interior Photo Preview */}
            <div className="lg:col-span-6">
              <div
                onClick={() =>
                  setLightboxImg({
                    src: selectedTier.image,
                    label: selectedTier.title,
                    sub: `${selectedTier.yearLabel} • ${selectedTier.capacity}`,
                  })
                }
                className="group relative rounded-2xl overflow-hidden border border-white/15 shadow-xl cursor-pointer aspect-[4/3]"
              >
                <img
                  src={selectedTier.image}
                  alt={selectedTier.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400 text-slate-950">
                    {selectedTier.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-slate-950/75 px-3 py-1.5 rounded-full text-white">
                    <Maximize2 className="w-3.5 h-3.5 text-amber-400" />
                    Zoom Room
                  </span>
                </div>
              </div>
            </div>

            {/* Room Specs & Merit Info */}
            <div className="lg:col-span-6 space-y-5">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="px-3 py-1 rounded-full text-xs font-extrabold bg-amber-400/15 text-amber-300 border border-amber-400/30">
                  {selectedTier.badge}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-300">
                  {selectedTier.yearLabel}
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-white">{selectedTier.title}</h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                {selectedTier.description}
              </p>

              <div className="space-y-2.5">
                {selectedTier.perks.map((perk) => (
                  <div key={perk} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/auth"
                  className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-extrabold text-xs sm:text-sm px-6 py-3 rounded-xl transition"
                >
                  Register for {selectedTier.yearLabel} Allotment
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* All 3 Room Layouts Quick Thumbnail Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          {roomTiers.map((tier) => (
            <div
              key={tier.id}
              onClick={() => setSelectedTier(tier)}
              className={`cursor-pointer rounded-2xl overflow-hidden border transition flex items-center gap-3.5 p-3 ${
                selectedTier.id === tier.id
                  ? 'bg-amber-400/10 border-amber-400'
                  : 'bg-[#0e1526] border-white/10 hover:border-white/25'
              }`}
            >
              <img
                src={tier.image}
                alt={tier.title}
                className="w-20 h-16 rounded-xl object-cover shrink-0"
              />
              <div>
                <div className="text-[11px] font-bold text-amber-400">{tier.yearLabel}</div>
                <div className="text-sm font-extrabold text-white">{tier.capacity}</div>
                <div className="text-xs text-slate-400">{tier.badge}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. HYGIENIC MESS & WEEKLY DINING MENU */}
      <section id="mess" className="bg-[#0a101f] border-y border-white/10 py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center space-y-3">
            <span className="px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-emerald-400/15 text-emerald-300 border border-emerald-400/30">
              Nutritious Dining Hall
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold">
              Hostel Mess & <span className="text-amber-400">Weekly Menu</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm sm:text-base">
              Freshly prepared homestyle vegetarian & non-vegetarian options, RO drinking water, and student-supervised hygiene standards.
            </p>
          </div>

          {/* 4-Meal Daily Schedule Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {messTimings.map((m, idx) => (
              <motion.div
                key={m.meal}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="bg-[#0f1629] border border-white/10 rounded-2xl p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-base text-white flex items-center gap-2">
                    <Coffee className="w-4 h-4 text-amber-400" />
                    {m.meal}
                  </span>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 bg-emerald-500/10 px-2.5 py-1 rounded-lg">
                  <Clock className="w-3.5 h-3.5" />
                  {m.time}
                </div>
                <p className="text-xs text-slate-300 leading-relaxed pt-1">{m.items}</p>
              </motion.div>
            ))}
          </div>

          {/* Interactive Day-by-Day Menu Explorer */}
          <div className="bg-[#0f1629] border border-white/10 rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-xl font-extrabold text-white">Weekly Rotating Menu</h3>
                <p className="text-xs text-slate-400">Select a day to check scheduled dishes</p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {Object.keys(weeklyMenu).map((day) => (
                  <button
                    key={day}
                    onClick={() => setSelectedDay(day)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                      selectedDay === day
                        ? 'bg-amber-400 text-slate-950'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {day.slice(0, 3)}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4">
                <div className="text-xs font-extrabold uppercase text-amber-400">
                  {selectedDay} • Breakfast
                </div>
                <p className="text-sm text-slate-200 mt-1.5">{weeklyMenu[selectedDay].breakfast}</p>
              </div>
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4">
                <div className="text-xs font-extrabold uppercase text-emerald-400">
                  {selectedDay} • Lunch
                </div>
                <p className="text-sm text-slate-200 mt-1.5">{weeklyMenu[selectedDay].lunch}</p>
              </div>
              <div className="bg-white/[0.04] border border-white/10 rounded-2xl p-4">
                <div className="text-xs font-extrabold uppercase text-orange-400">
                  {selectedDay} • Dinner
                </div>
                <p className="text-sm text-slate-200 mt-1.5">{weeklyMenu[selectedDay].dinner}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ESSENTIAL HOSTEL FACILITIES (9-CARD GRID) */}
      <section id="features" className="max-w-7xl mx-auto px-4 py-20 space-y-12">
        <div className="text-center space-y-3">
          <span className="px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-amber-400/15 text-amber-300 border border-amber-400/30">
            Complete Hostel Ecosystem
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold">
            Everything Required for <span className="text-amber-400">Campus Life</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, idx) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className={`bg-[#0f1629] border border-white/10 ${f.borderHover} rounded-3xl p-7 space-y-4 transition shadow-lg`}
              >
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${f.accent}`} />
                </div>
                <h3 className="text-xl font-bold text-white">{f.title}</h3>
                <p className="text-sm text-slate-300 leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Code of Conduct & Hostel Guidelines Banner */}
        <div className="bg-gradient-to-r from-[#11192e] to-[#0c1324] border border-amber-400/25 rounded-3xl p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-400">
              <FileCheck2 className="w-4 h-4" /> Discipline & Safety
            </div>
            <h3 className="text-2xl font-black text-white">Hostel Guidelines</h3>
            <p className="text-xs sm:text-sm text-slate-300">
              Standard residential rules ensuring safety, peace, and equal comfort for every resident.
            </p>
          </div>
          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {hostelRules.map((rule) => (
              <div
                key={rule}
                className="bg-white/[0.04] border border-white/10 rounded-2xl p-4 flex items-start gap-2.5 text-xs sm:text-sm text-slate-200"
              >
                <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{rule}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CAMPUS GALLERY WITH CLICK-TO-ZOOM LIGHTBOX */}
      <section id="gallery" className="bg-[#0a101f] border-y border-white/10 py-20 px-4">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 flex items-center gap-1.5">
                <Camera className="w-4 h-4" /> Visual Tour
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold mt-1">
                Hostel Infrastructure & Grounds
              </h2>
            </div>
            <p className="text-xs text-slate-400">Click any photo to view full screen</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {campusPhotos.map((p, idx) => (
              <motion.div
                key={p.src}
                custom={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                onClick={() => setLightboxImg(p)}
                className="group cursor-pointer bg-[#0f1629] rounded-2xl overflow-hidden border border-white/10 hover:border-amber-400/50 transition shadow-xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={p.src}
                    alt={p.label}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute top-3 right-3 p-2 rounded-full bg-slate-950/70 text-white opacity-0 group-hover:opacity-100 transition">
                    <Maximize2 className="w-4 h-4" />
                  </div>
                </div>
                <div className="p-4">
                  <h4 className="font-bold text-white text-sm">{p.label}</h4>
                  <p className="text-xs text-slate-400 mt-1">{p.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImg(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-lg flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.92 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[#0f1629] border border-white/15 rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setLightboxImg(null)}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-slate-950/80 text-white hover:bg-amber-400 hover:text-slate-950 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxImg.src}
                alt={lightboxImg.label}
                className="w-full max-h-[75vh] object-cover"
              />
              <div className="p-5">
                <h4 className="font-extrabold text-lg text-white">{lightboxImg.label}</h4>
                <p className="text-sm text-slate-400">{lightboxImg.sub}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 6. FILTERABLE NOTICE BOARD */}
      <section id="notices" className="max-w-5xl mx-auto px-4 py-20 space-y-8">
        <div className="text-center space-y-2">
          <span className="px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-amber-400/15 text-amber-300">
            Announcements
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold">
            Hostel <span className="text-amber-400">Notice Board</span>
          </h2>
        </div>

        <div className="rounded-3xl overflow-hidden border border-white/10 bg-[#0f1629] shadow-2xl">
          <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-slate-950">
            <div className="flex items-center gap-3">
              <Bell className="w-6 h-6" />
              <div>
                <h3 className="font-extrabold text-lg">Live Bulletin</h3>
                <p className="text-xs font-semibold opacity-85">Filter announcements by category</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {['ALL', 'FRESH', 'URGENT', 'UPDATE'].map((tag) => (
                <button
                  key={tag}
                  onClick={() => setNoticeFilter(tag)}
                  className={`px-3 py-1 rounded-full text-xs font-extrabold transition cursor-pointer ${
                    noticeFilter === tag
                      ? 'bg-slate-950 text-amber-400'
                      : 'bg-slate-950/15 text-slate-950 hover:bg-slate-950/25'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 space-y-4">
            {filteredNotices.map((n) => (
              <motion.div
                key={n.id}
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="bg-white/[0.04] border border-white/10 rounded-2xl p-5 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${n.tagColor}`}>
                      {n.tag}
                    </span>
                    <h4 className="font-bold text-white">{n.title}</h4>
                  </div>
                  <span className="text-xs text-slate-400">{n.date}</span>
                </div>
                <p className="text-sm text-slate-300">{n.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ ACCORDION & HELPDESK */}
      <section className="max-w-6xl mx-auto px-4 pb-24 space-y-14">
        <div className="max-w-3xl mx-auto space-y-4">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-center mb-6">
            Frequently Asked <span className="text-amber-400">Questions</span>
          </h3>
          {faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.q}
                className="bg-[#0f1629] border border-white/10 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm sm:text-base text-white cursor-pointer"
                >
                  <span>{item.q}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-amber-400 shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="px-6 pb-4 text-xs sm:text-sm text-slate-300 leading-relaxed"
                    >
                      {item.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Helpdesk & Quick Query */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-4">
            <div className="bg-[#0f1629] p-6 rounded-2xl border border-white/10 flex gap-4">
              <MapPin className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-white">Central Hostel Office</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Residential Administration Block, Main Campus Avenue
                </p>
              </div>
            </div>

            <div className="bg-[#0f1629] p-6 rounded-2xl border border-white/10 flex gap-4">
              <Phone className="w-6 h-6 text-emerald-400 shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-white">24/7 Warden & Medical Desk</h4>
                <p className="text-sm text-slate-400 mt-1">
                  Warden Desk: +91 98765 43210<br />
                  Maintenance & First-Aid: +91 91234 56789
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSupportSent(true);
              setTimeout(() => setSupportSent(false), 4000);
              e.target.reset();
            }}
            className="bg-[#0f1629] p-6 rounded-2xl border border-white/10 space-y-4"
          >
            <h4 className="font-bold text-lg text-amber-400">Quick Support Query</h4>
            {supportSent && (
              <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold">
                Message received! Our hostel desk will respond shortly.
              </div>
            )}
            <input
              required
              placeholder="Your Name"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white outline-none focus:border-amber-400"
            />
            <input
              type="email"
              required
              placeholder="Email Address"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white outline-none focus:border-amber-400"
            />
            <textarea
              rows={3}
              required
              placeholder="How can we help?"
              className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 font-extrabold py-3 rounded-xl transition cursor-pointer"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 px-4 text-center text-xs text-slate-500">
        © 2026 HostelHub Smart Management System. All rights reserved.
      </footer>
    </div>
  );
}