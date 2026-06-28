import { useState, useEffect } from "react";
import FAQ from '../components/sections/FAQ';
import Contact from '../components/sections/Contact'
import { Link } from "react-router-dom";
 
// ─── DATA ────────────────────────────────────────────────────────────────────
 
const FEATURES = [
  {color: "bg-violet-100 dark:bg-violet-900/40 text-violet-600", title: "Kanban Boards", desc: "Visual workflow management that adapts to how your team thinks and works." },
  {color: "bg-blue-100 dark:bg-blue-900/40 text-blue-600", title: "Time Tracking", desc: "Log hours effortlessly and generate accurate reports with one click." },
  {color: "bg-green-100 dark:bg-green-900/40 text-green-600", title: "File Sharing", desc: "Attach, preview, and version files directly inside any task or project." },
  {color: "bg-pink-100 dark:bg-pink-900/40 text-pink-600", title: "Team Chat", desc: "Real-time messaging that lives right next to your work, not in a separate app." },
  {color: "bg-orange-100 dark:bg-orange-900/40 text-orange-600", title: "Goal Tracking", desc: "Set OKRs and watch progress bars fill as your team ships." },
  {color: "bg-teal-100 dark:bg-teal-900/40 text-teal-600", title: "50+ Integrations", desc: "Connect Slack, GitHub, Figma, Jira, and dozens more in minutes." },
];
 
const PRODUCT_CARDS = [
  {title: "Real-time Collaboration", desc: "Work side-by-side with your team no matter where they are. Live cursors, shared editing, and instant sync keep everyone on the same page." },
  {title: "Smart Task Automation", desc: "Eliminate repetitive work with rule-based automations. Assign tasks, update statuses, and trigger notifications automatically." },
  {title: "Advanced Analytics", desc: "Understand how your team works with burndown charts, velocity trends, and custom dashboards that surface what matters most." },
];
 
const TESTIMONIALS = [
  { name: "Asif Ali", role: "CTO", company: "Finstack", quote: "FlowSync cut our sprint planning from 3 hours to 20 minutes. The automation alone saved us two full days every month.", stars: 5, initials: "MH", color: "bg-violet-500" },
  { name: "Azmat Ameen", role: "Head of Product", company: "Launchpad Co.", quote: "We tried four tools before FlowSync. The real-time collaboration is genuinely different — it feels like everyone is in the same room.", stars: 5, initials: "PN", color: "bg-blue-500" },
  { name: "Azam GG", role: "Engineering Lead", company: "Cortex Labs", quote: "The GitHub integration alone sold us. Commits close tasks, PRs update cards — our board stays accurate without anyone touching it.", stars: 5, initials: "JL", color: "bg-teal-500" },
];
 
const PLANS = [
  {
    name: "Starter",
    monthly: 0, annual: 0,
    desc: "Perfect for freelancers and small teams just getting started.",
    cta: "Get Started Free",
    featured: false,
    features: [
      { label: "Up to 5 members", included: true },
      { label: "3 active projects", included: true },
      { label: "2 GB file storage", included: true },
      { label: "Basic analytics", included: true },
      { label: "Priority support", included: false },
      { label: "Custom integrations", included: false },
    ],
  },
  {
    name: "Pro",
    monthly: 19, annual: 15,
    desc: "For growing teams that need more power and fewer limits.",
    cta: "Start Free Trial",
    featured: true,
    features: [
      { label: "Unlimited members", included: true },
      { label: "Unlimited projects", included: true },
      { label: "50 GB file storage", included: true },
      { label: "Advanced analytics", included: true },
      { label: "Priority support", included: true },
      { label: "Custom integrations", included: false },
    ],
  },
  {
    name: "Business",
    monthly: 49, annual: 39,
    desc: "Enterprise-grade controls for security-conscious organisations.",
    cta: "Contact Sales",
    featured: false,
    features: [
      { label: "Unlimited members", included: true },
      { label: "Unlimited projects", included: true },
      { label: "500 GB file storage", included: true },
      { label: "Custom dashboards", included: true },
      { label: "Dedicated support", included: true },
      { label: "Custom integrations", included: true },
    ],
  },
];
 
// ─── NAV ─────────────────────────────────────────────────────────────────────
 
function Navbar({ dark, toggleDark }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
 
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
 
  const links = ["Features", "Pricing", "Testimonials", "FAQ", "Contact"];
 
  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "backdrop-blur-md bg-white/80 dark:bg-slate-900/80 border-b border-slate-200/50 dark:border-slate-700/50 shadow-sm" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 font-bold text-xl text-slate-900 dark:text-white">
          <svg className="w-6 h-6 text-violet-600" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13 2L4.5 13H11L10 22L20.5 10H14L13 2Z" />
          </svg>
          FlowSync
        </a>
 
        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors">
              {l}
            </a>
          ))}
        </div>
 
        {/* Right actions */}
        <div className="flex items-center gap-3">
          <button onClick={toggleDark} className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
            {dark ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M17.657 17.657l-.707-.707M6.343 6.343l-.707-.707M12 6a6 6 0 100 12A6 6 0 0012 6z" /></svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9 9 0 008.354-5.646z" /></svg>
            )}
          </button>
          <Link to="/onboarding" className="hidden md:inline-flex items-center px-4 py-2 rounded-lg text-sm font-semibold text-white bg-violet-600 hover:bg-violet-700 transition-colors shadow-sm shadow-violet-200 dark:shadow-violet-900/30">
            Get Started Free
          </Link>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} /></svg>
          </button>
        </div>
      </div>
 
      {/* Mobile drawer */}
      <div className={`md:hidden overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-72" : "max-h-0"} bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700`}>
        <div className="px-4 py-3 space-y-1">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)} className="block py-2 text-slate-700 dark:text-slate-300 hover:text-violet-600 dark:hover:text-violet-400 font-medium text-sm">
              {l}
            </a>
          ))}
          <Link to="/onboarding" className="block mt-2 text-center py-2.5 rounded-lg text-sm font-semibold text-white bg-violet-600">
            Get Started Free
          </Link>
        </div>
      </div>
    </nav>
  );
}
 
// ─── HERO ────────────────────────────────────────────────────────────────────
 
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-white dark:bg-slate-900">
      {/* Gradient orbs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-violet-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 right-0 w-[500px] h-[500px] bg-indigo-400/20 rounded-full blur-3xl pointer-events-none" />
 
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left */}
        <div>
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-medium bg-violet-50 dark:bg-violet-900/30 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-700 mb-6">
            ✦ Trusted by 10,000+ teams
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 dark:text-white leading-tight mb-6">
            Ship faster, <br />
            <span className="text-violet-600">together.</span>
          </h1>
          <p className="text-lg text-slate-500 dark:text-slate-400 mb-8 max-w-md leading-relaxed">
            FlowSync keeps your team aligned with real-time collaboration, smart automation, and analytics that actually make sense.
          </p>
          <div className="flex flex-wrap gap-3 mb-10">
            <Link to="/onboarding" className="px-6 py-3 rounded-xl font-semibold text-white bg-violet-600 hover:bg-violet-700 shadow-lg shadow-violet-200 dark:shadow-violet-900/40 transition-all duration-200 active:scale-[0.98]">
              Start Free Trial
            </Link>
            <button className="px-6 py-3 rounded-xl font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-200 flex items-center gap-2">
              <svg className="w-5 h-5 text-violet-600" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" /></svg>
              Watch Demo
            </button>
          </div>
          {/* Stats */}
          <div className="flex flex-wrap gap-6">
            {[["10k+", "Users"], ["99.9%", "Uptime"], ["4.9★", "Rating"]].map(([val, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-slate-900 dark:text-white">{val}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
              </div>
            ))}
          </div>
        </div>
 
        {/* Right — dashboard mockup */}
        <div className="hidden lg:block">
          <div className="relative rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-2xl shadow-slate-200/60 dark:shadow-slate-900/60 p-5 max-w-md mx-auto">
            {/* Header bar */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex gap-1.5"><span className="w-3 h-3 rounded-full bg-red-400" /><span className="w-3 h-3 rounded-full bg-yellow-400" /><span className="w-3 h-3 rounded-full bg-green-400" /></div>
              <span className="text-xs text-slate-400 font-medium">FlowSync Dashboard</span>
              <div className="w-6" />
            </div>
            {/* Mini chart */}
            <div className="bg-slate-50 dark:bg-slate-700/40 rounded-xl p-4 mb-4">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-3">Task Completion — This Week</p>
              <svg viewBox="0 0 280 60" className="w-full">
                <polyline points="0,55 40,40 80,42 120,20 160,25 200,10 240,15 280,5" fill="none" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <polyline points="0,55 40,40 80,42 120,20 160,25 200,10 240,15 280,5 280,60 0,60" fill="url(#grad)" opacity="0.15" />
                <defs><linearGradient id="grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7c3aed" /><stop offset="100%" stopColor="#7c3aed" stopOpacity="0" /></linearGradient></defs>
              </svg>
            </div>
            {/* Tasks */}
            <div className="space-y-2">
              {[
                { label: "Design review", done: true, tag: "Design" },
                { label: "API integration", done: false, tag: "Engineering" },
                { label: "Q3 report draft", done: true, tag: "Marketing" },
                { label: "User interviews", done: false, tag: "Research" },
              ].map((t) => (
                <div key={t.label} className="flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/40 transition-colors">
                  <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${t.done ? "bg-violet-600 border-violet-600" : "border-slate-300 dark:border-slate-600"}`}>
                    {t.done && <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>}
                  </span>
                  <span className={`flex-1 text-sm ${t.done ? "line-through text-slate-400" : "text-slate-700 dark:text-slate-200"}`}>{t.label}</span>
                  <span className="text-xs px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400">{t.tag}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 
// ─── PRODUCT OVERVIEW ─────────────────────────────────────────────────────────
 
function ProductOverview() {
  return (
    <section id="features" className="py-20 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-sm font-medium text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/30 rounded-full mb-4">Product</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">Everything your team needs to ship faster</h2>
          <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto">Three pillars. One platform. Zero friction.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PRODUCT_CARDS.map((c) => (
            <div key={c.title} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-7 hover:shadow-lg hover:shadow-violet-100 dark:hover:shadow-violet-900/20 transition-all duration-300">
              <span className="text-3xl mb-4 block">{c.icon}</span>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{c.title}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-4">{c.desc}</p>
              <a href="#" className="text-sm font-medium text-violet-600 dark:text-violet-400 hover:underline">Learn more →</a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
// ─── FEATURES & BENEFITS ─────────────────────────────────────────────────────
 
function Features() {
  return (
    <section className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block px-3 py-1 text-sm font-medium text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/30 rounded-full mb-4">Features</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">Built for modern teams</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((f) => (
            <div key={f.title} className="group p-6 rounded-2xl border border-slate-100 dark:border-slate-700 bg-white dark:bg-slate-800 hover:-translate-y-1 hover:shadow-md transition-all duration-300">
              <span className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4 ${f.color}`}>{f.icon}</span>
              <h3 className="font-semibold text-slate-900 dark:text-white mb-1">{f.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
 
function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block px-3 py-1 text-sm font-medium text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/30 rounded-full mb-4">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">Loved by teams worldwide</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className="bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-7 shadow-sm">
              <div className="flex gap-1 mb-4">{Array(t.stars).fill(0).map((_, i) => <span key={i} className="text-yellow-400">★</span>)}</div>
              <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed mb-5">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <span className={`w-10 h-10 rounded-full ${t.color} flex items-center justify-center text-white text-xs font-bold`}>{t.initials}</span>
                <div>
                  <p className="font-semibold text-slate-900 dark:text-white text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{t.role} · {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
// ─── PRICING ─────────────────────────────────────────────────────────────────
 
function Pricing() {
  const [annual, setAnnual] = useState(false);
  return (
    <section id="pricing" className="py-20 bg-white dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block px-3 py-1 text-sm font-medium text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-900/30 rounded-full mb-4">Pricing</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-6">Simple, transparent pricing</h2>
          {/* Toggle */}
          <div className="inline-flex items-center gap-3 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            <button onClick={() => setAnnual(false)} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${!annual ? "bg-white dark:bg-slate-700 shadow text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}>Monthly</button>
            <button onClick={() => setAnnual(true)} className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all flex items-center gap-2 ${annual ? "bg-white dark:bg-slate-700 shadow text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}>
              Annual
              <span className="text-xs px-1.5 py-0.5 rounded-full bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-400 font-semibold">20% off</span>
            </button>
          </div>
        </div>
 
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map((plan) => (
            <div key={plan.name} className={`rounded-2xl p-8 border transition-all duration-200 ${plan.featured ? "border-violet-600 shadow-xl shadow-violet-100 dark:shadow-violet-900/30 relative" : "border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800"}`}>
              {plan.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-xs font-semibold text-white bg-violet-600 shadow-sm">Most Popular</span>
              )}
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">{plan.name}</h3>
              <div className="flex items-end gap-1 mb-2">
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">${annual ? plan.annual : plan.monthly}</span>
                <span className="text-slate-400 dark:text-slate-500 mb-1.5">/mo</span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{plan.desc}</p>
              <ul className="space-y-2.5 mb-7">
                {plan.features.map((f) => (
                  <li key={f.label} className="flex items-center gap-2.5 text-sm">
                    {f.included ? (
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" /></svg>
                    ) : (
                      <span className="w-4 h-4 flex items-center justify-center text-slate-300 dark:text-slate-600 flex-shrink-0">—</span>
                    )}
                    <span className={f.included ? "text-slate-700 dark:text-slate-200" : "text-slate-400 dark:text-slate-500"}>{f.label}</span>
                  </li>
                ))}
              </ul>
              <Link to="/onboarding" className={`block text-center py-2.5 rounded-xl font-semibold text-sm transition-all duration-200 ${plan.featured ? "bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-200 dark:shadow-violet-900/30" : "bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-800 dark:text-slate-200"}`}>
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
 
// ─── FOOTER ──────────────────────────────────────────────────────────────────
 
function Footer() {
  const [email, setEmail] = useState("");
  const [subDone, setSubDone] = useState(false);
 
  return (
    <footer className="bg-slate-900 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <a href="/" className="flex items-center gap-2 font-bold text-xl text-white mb-3">
            <svg className="w-6 h-6 text-violet-500" viewBox="0 0 24 24" fill="currentColor"><path d="M13 2L4.5 13H11L10 22L20.5 10H14L13 2Z" /></svg>
            FlowSync
          </a>
          <p className="text-sm leading-relaxed mb-5">The collaboration platform that keeps distributed teams in sync.</p>
          <div className="flex gap-3">
            {[
              { label: "X", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.254 5.622 5.91-5.622z" },
              { label: "Li", path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
              { label: "GH", path: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" },
              { label: "YT", path: "M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" },
            ].map((s) => (
              <a key={s.label} href="#" aria-label={s.label} className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors">
                <svg className="w-4 h-4 text-slate-300 fill-current" viewBox="0 0 24 24"><path d={s.path} /></svg>
              </a>
            ))}
          </div>
        </div>
 
        {/* Product */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Product</h4>
          <ul className="space-y-2.5 text-sm">
            {["Features", "Pricing", "Changelog", "Roadmap", "Integrations"].map((l) => (
              <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
 
        {/* Company */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Company</h4>
          <ul className="space-y-2.5 text-sm">
            {["About", "Blog", "Careers", "Press", "Contact"].map((l) => (
              <li key={l}><a href="#" className="hover:text-white transition-colors">{l}</a></li>
            ))}
          </ul>
        </div>
 
        {/* Newsletter */}
        <div>
          <h4 className="text-white font-semibold text-sm mb-4">Stay in the loop</h4>
          <p className="text-sm mb-3">Product updates delivered to your inbox.</p>
          {subDone ? (
            <p className="text-sm text-green-400">✓ You're subscribed!</p>
          ) : (
            <div className="flex gap-2">
              <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@company.com" className="flex-1 min-w-0 px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-violet-500" />
              <button onClick={() => { if (email) setSubDone(true); }} className="px-3 py-2 rounded-lg bg-violet-600 hover:bg-violet-700 text-white text-sm transition-colors">→</button>
            </div>
          )}
        </div>
      </div>
 
      {/* Bottom bar */}
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm">
          <span>© {new Date().getFullYear()} FlowSync, Inc. All rights reserved.</span>
          <div className="flex gap-4">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
 
// ─── PAGE ─────────────────────────────────────────────────────────────────────
 
export default function LandingPage({ dark, toggleDark }) {
  return (
    <div className="min-h-screen">
      <Navbar dark={dark} toggleDark={toggleDark} />
      <Hero />
      <ProductOverview />
      <Features />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Contact />
      <Footer />
    </div>
  );
}
 
