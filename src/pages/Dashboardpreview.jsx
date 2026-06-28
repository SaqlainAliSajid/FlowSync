import { useState } from "react";
import { Link } from "react-router-dom";
 
// ─── STATIC DATA ──────────────────────────────────────────────────────────────
 
const KPI_CARDS = [
  { label: "Total Projects", value: "24", trend: "+3 this month", up: true, icon: "📁", color: "bg-violet-100 dark:bg-violet-900/40 text-violet-600" },
  { label: "Active Tasks", value: "142", trend: "-5 today", up: false, icon: "✅", color: "bg-blue-100 dark:bg-blue-900/40 text-blue-600" },
  { label: "Team Members", value: "18", trend: "No change", up: null, icon: "👥", color: "bg-green-100 dark:bg-green-900/40 text-green-600" },
  { label: "Done This Week", value: "37", trend: "+12%", up: true, icon: "🏆", color: "bg-orange-100 dark:bg-orange-900/40 text-orange-600" },
];
 
const ACTIVITY = [
  { initials: "AL", color: "bg-violet-500", action: "completed", task: "Design review", project: "Brand Refresh", time: "2m ago" },
  { initials: "SR", color: "bg-blue-500", action: "created", task: "Q3 Report draft", project: "Marketing", time: "14m ago" },
  { initials: "JK", color: "bg-teal-500", action: "commented on", task: "API integration", project: "Backend v2", time: "1h ago" },
  { initials: "MW", color: "bg-pink-500", action: "moved", task: "User interviews", project: "Research", time: "3h ago" },
  { initials: "PC", color: "bg-orange-500", action: "closed", task: "Sprint 14 planning", project: "Platform", time: "5h ago" },
];
 
// Sparkline points for task completion over 7 days
const SPARKLINE = [30, 55, 45, 70, 60, 85, 78];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
 
// Donut chart data
const DONUT_DATA = [
  { label: "Done", value: 42, color: "#7c3aed" },
  { label: "In Progress", value: 28, color: "#3b82f6" },
  { label: "To Do", value: 20, color: "#e2e8f0" },
  { label: "Blocked", value: 10, color: "#f87171" },
];
 
const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: "🏠" },
  { id: "projects", label: "Projects", icon: "📁" },
  { id: "tasks", label: "Tasks", icon: "✅" },
  { id: "team", label: "Team", icon: "👥" },
  { id: "analytics", label: "Analytics", icon: "📊" },
  { id: "settings", label: "Settings", icon: "⚙️" },
];
 
// ─── SPARKLINE CHART ─────────────────────────────────────────────────────────
 
function Sparkline() {
  const max = Math.max(...SPARKLINE);
  const min = Math.min(...SPARKLINE);
  const norm = (v) => ((v - min) / (max - min)) * 80 + 10; // 10–90 range in SVG height
  const pts = SPARKLINE.map((v, i) => `${(i / (SPARKLINE.length - 1)) * 280},${100 - norm(v)}`).join(" ");
 
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-6 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">Task Completion</h3>
          <p className="text-xs text-slate-400 mt-0.5">Last 7 days</p>
        </div>
        <span className="text-xs px-2 py-1 rounded-full bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 font-medium">↑ 18%</span>
      </div>
      <svg viewBox="0 0 280 100" className="w-full h-32">
        <defs>
          <linearGradient id="sparkGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7c3aed" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polyline points={`${pts} ${(SPARKLINE.length - 1) / (SPARKLINE.length - 1) * 280},100 0,100`} fill="url(#sparkGrad)" />
        <polyline points={pts} fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        {SPARKLINE.map((v, i) => (
          <circle key={i} cx={(i / (SPARKLINE.length - 1)) * 280} cy={100 - norm(v)} r="3.5" fill="#7c3aed" />
        ))}
      </svg>
      <div className="flex justify-between mt-2">
        {DAYS.map((d) => <span key={d} className="text-xs text-slate-400">{d}</span>)}
      </div>
    </div>
  );
}
 
// ─── DONUT CHART ─────────────────────────────────────────────────────────────
 
function DonutChart() {
  const total = DONUT_DATA.reduce((s, d) => s + d.value, 0);
  let cumAngle = -90;
  const R = 40, CX = 60, CY = 60;
 
  const slices = DONUT_DATA.map((d) => {
    const angle = (d.value / total) * 360;
    const start = cumAngle;
    cumAngle += angle;
    const toRad = (deg) => (deg * Math.PI) / 180;
    const x1 = CX + R * Math.cos(toRad(start));
    const y1 = CY + R * Math.sin(toRad(start));
    const x2 = CX + R * Math.cos(toRad(cumAngle));
    const y2 = CY + R * Math.sin(toRad(cumAngle));
    const large = angle > 180 ? 1 : 0;
    return { ...d, path: `M ${CX} ${CY} L ${x1} ${y1} A ${R} ${R} 0 ${large} 1 ${x2} ${y2} Z` };
  });
 
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-6 shadow-sm">
      <div className="mb-4">
        <h3 className="font-semibold text-slate-900 dark:text-white">Tasks by Status</h3>
        <p className="text-xs text-slate-400 mt-0.5">Current sprint</p>
      </div>
      <div className="flex items-center gap-6">
        <svg viewBox="0 0 120 120" className="w-28 h-28 flex-shrink-0">
          <circle cx={CX} cy={CY} r={R - 10} fill="none" stroke="#f1f5f9" strokeWidth="1" />
          {slices.map((s, i) => <path key={i} d={s.path} fill={s.color} opacity="0.9" />)}
          <circle cx={CX} cy={CY} r={R - 16} fill="white" className="dark:fill-slate-800" />
          <text x={CX} y={CY + 4} textAnchor="middle" className="text-xs" fill="#7c3aed" fontSize="12" fontWeight="700">100</text>
        </svg>
        <div className="space-y-2 flex-1">
          {DONUT_DATA.map((d) => (
            <div key={d.label} className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: d.color }} />
              <span className="text-xs text-slate-600 dark:text-slate-300 flex-1">{d.label}</span>
              <span className="text-xs font-semibold text-slate-800 dark:text-white">{d.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
 
// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
 
function Sidebar({ active, setActive, open }) {
  return (
    <aside className={`fixed inset-y-0 left-0 z-30 w-60 bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-700 flex flex-col transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"} lg:translate-x-0`}>
      {/* Logo */}
      <div className="h-16 flex items-center px-5 border-b border-slate-100 dark:border-slate-800">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-slate-900 dark:text-white">
          <svg className="w-5 h-5 text-violet-600" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4.5 13H11L10 22L20.5 10H14L13 2Z" /></svg>
          FlowSync
        </Link>
      </div>
 
      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
              active === item.id
                ? "bg-violet-100 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300"
                : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
 
      {/* User */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer">
          <div className="w-9 h-9 rounded-full bg-violet-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">JS</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">Saqlain Ali</p>
            <p className="text-xs text-slate-400 truncate">Saqlain@company.com</p>
          </div>
          <Link to="/" className="text-xs text-slate-400 hover:text-red-500 transition-colors">↩</Link>
        </div>
      </div>
    </aside>
  );
}
 
// ─── HEADER ──────────────────────────────────────────────────────────────────
 
function Header({ toggleSidebar }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const [showDropdown, setShowDropdown] = useState(false);
 
  return (
    <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 flex items-center px-6 gap-4">
      {/* Mobile toggle */}
      <button onClick={toggleSidebar} className="lg:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>
      </button>
 
      <div className="flex-1">
        <h1 className="text-lg font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-xs text-slate-400">{greeting}, Saqlain 👋</p>
      </div>
 
      {/* Search */}
      <div className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 w-52">
        <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        <input type="text" placeholder="Search…" className="bg-transparent text-sm text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none w-full" />
      </div>
 
      {/* Bell */}
      <button className="relative w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500" />
      </button>
 
      {/* Avatar dropdown */}
      <div className="relative">
        <button onClick={() => setShowDropdown(!showDropdown)} className="w-9 h-9 rounded-full bg-violet-600 flex items-center justify-center text-white text-sm font-bold">JS</button>
        {showDropdown && (
          <div className="absolute right-0 top-11 w-44 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl shadow-lg py-1 z-50">
            {["Profile", "Settings", "Help"].map((i) => <button key={i} className="w-full text-left px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700">{i}</button>)}
            <div className="border-t border-slate-100 dark:border-slate-700 mt-1 pt-1">
              <Link to="/" className="block px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">Logout</Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
 
// ─── PROFILE CARD ─────────────────────────────────────────────────────────────
 
function ProfileCard() {
  const circumference = 2 * Math.PI * 20;
  const offset = circumference - (80 / 100) * circumference;
 
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 shadow-sm">
      <div className="flex items-center gap-4 mb-4">
        <div className="relative w-14 h-14">
          <svg className="w-14 h-14 -rotate-90" viewBox="0 0 48 48">
            <circle cx="24" cy="24" r="20" fill="none" stroke="#e2e8f0" strokeWidth="4" />
            <circle cx="24" cy="24" r="20" fill="none" stroke="#7c3aed" strokeWidth="4" strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" style={{ transition: "stroke-dashoffset 1s ease" }} />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs font-bold text-violet-600">80%</span>
          </div>
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">Saqlain Ali</p>
          <p className="text-xs text-slate-400">Product Manager</p>
          <p className="text-xs text-slate-400">Saqlain@company.com</p>
        </div>
      </div>
      <p className="text-xs text-slate-400 mb-3">Profile 80% complete</p>
      <div className="grid grid-cols-3 gap-2 mb-4">
        {[["12", "Assigned"], ["8", "Done"], ["4", "In Progress"]].map(([val, label]) => (
          <div key={label} className="text-center py-2 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
            <p className="font-bold text-slate-900 dark:text-white">{val}</p>
            <p className="text-xs text-slate-400 leading-tight">{label}</p>
          </div>
        ))}
      </div>
      <button className="w-full py-2 rounded-xl border border-violet-300 dark:border-violet-700 text-sm font-medium text-violet-600 dark:text-violet-400 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors">
        Edit Profile
      </button>
    </div>
  );
}
 
// ─── QUICK ACTIONS ────────────────────────────────────────────────────────────
 
function QuickActions() {
  const actions = [
    { label: "+ New Project", color: "bg-violet-600 hover:bg-violet-700 text-white" },
    { label: "+ Add Task", color: "bg-blue-500 hover:bg-blue-600 text-white" },
    { label: "Invite Member", color: "bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200" },
    { label: "View Reports", color: "bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-200" },
  ];
 
  return (
    <div className="grid grid-cols-2 gap-2">
      {actions.map((a) => (
        <button key={a.label} className={`py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${a.color}`}>
          {a.label}
        </button>
      ))}
    </div>
  );
}
 
// ─── PAGE ─────────────────────────────────────────────────────────────────────
 
export default function DashboardPreview() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
 
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex">
      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-20 bg-black/40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
 
      <Sidebar active={activeNav} setActive={setActiveNav} open={sidebarOpen} />
 
      {/* Main */}
      <div className="flex-1 flex flex-col lg:ml-60 min-h-screen">
        <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
 
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-7xl mx-auto">
 
            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
              {KPI_CARDS.map((card) => (
                <div key={card.label} className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 p-5 shadow-sm flex items-center gap-4">
                  <span className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl flex-shrink-0 ${card.color}`}>{card.icon}</span>
                  <div>
                    <p className="text-2xl font-extrabold text-slate-900 dark:text-white">{card.value}</p>
                    <p className="text-xs text-slate-400 mb-1">{card.label}</p>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${card.up === true ? "bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400" : card.up === false ? "bg-red-50 dark:bg-red-900/30 text-red-500" : "bg-slate-100 dark:bg-slate-700 text-slate-400"}`}>
                      {card.up === true ? "↑" : card.up === false ? "↓" : "→"} {card.trend}
                    </span>
                  </div>
                </div>
              ))}
            </div>
 
            {/* Charts + Profile */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
              <div className="lg:col-span-1"><Sparkline /></div>
              <div className="lg:col-span-1"><DonutChart /></div>
              <div className="lg:col-span-1 space-y-4">
                <ProfileCard />
              </div>
            </div>
 
            {/* Activity + Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
              {/* Activity */}
              <div className="lg:col-span-2 bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {ACTIVITY.map((a, i) => (
                    <div key={i} className="flex items-center gap-3 py-2 border-b border-slate-50 dark:border-slate-700/50 last:border-0">
                      <span className={`w-9 h-9 rounded-full ${a.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}>{a.initials}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-700 dark:text-slate-200">
                          <span className="font-medium">{a.initials === "AL" ? "Alex" : a.initials === "SR" ? "Sara" : a.initials === "JK" ? "Jake" : a.initials === "MW" ? "Maya" : "Pat"}</span>
                          {" "}{a.action}{" "}
                          <span className="font-medium">"{a.task}"</span>
                        </p>
                        <p className="text-xs text-slate-400 truncate">{a.project} · {a.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <button className="mt-4 text-sm text-violet-600 dark:text-violet-400 hover:underline">View all activity →</button>
              </div>
 
              {/* Quick Actions */}
              <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-100 dark:border-slate-700 shadow-sm p-6">
                <h3 className="font-semibold text-slate-900 dark:text-white mb-4">Quick Actions</h3>
                <QuickActions />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
 
