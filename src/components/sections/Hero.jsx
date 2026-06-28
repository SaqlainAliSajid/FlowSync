import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import Button from '../ui/Button'
import Badge from '../ui/Badge'
import Modal from '../ui/Modal'
 
function MiniDashboardMockup() {
  const [progress1, setProgress1] = useState(0)
  const [progress2, setProgress2] = useState(0)
  const [progress3, setProgress3] = useState(0)
  const [activeTask, setActiveTask] = useState(null)
 
  useEffect(() => {
    const t1 = setTimeout(() => setProgress1(78), 600)
    const t2 = setTimeout(() => setProgress2(45), 900)
    const t3 = setTimeout(() => setProgress3(92), 1200)
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3) }
  }, [])
 
  const tasks = [
    { id: 1, label: 'Design system audit', done: true, tag: 'Design', color: 'bg-violet-100 text-violet-700' },
    { id: 2, label: 'API rate limiting', done: false, tag: 'Backend', color: 'bg-blue-100 text-blue-700' },
    { id: 3, label: 'Q3 roadmap review', done: false, tag: 'Planning', color: 'bg-amber-100 text-amber-700' },
    { id: 4, label: 'Launch checklist', done: true, tag: 'Launch', color: 'bg-green-100 text-green-700' },
  ]
 
  const chartBars = [40, 65, 50, 80, 70, 90, 75]
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S']
 
  return (
    <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 overflow-hidden animate-float" style={{ animationDelay: '0.5s' }}>
      {/* Window bar */}
      <div className="flex items-center gap-1.5 px-4 py-3 bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700">
        <span className="w-3 h-3 rounded-full bg-red-400" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-amber-400" aria-hidden="true" />
        <span className="w-3 h-3 rounded-full bg-green-400" aria-hidden="true" />
        <span className="ml-3 text-xs text-slate-400 font-mono">flowsync.app/dashboard</span>
      </div>
 
      <div className="p-4 space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Good morning,</p>
            <p className="text-sm font-bold text-slate-900 dark:text-white">Alex Chen 👋</p>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-green-600 font-medium">Live</span>
          </div>
        </div>
 
        {/* KPI row */}
        <div className="grid grid-cols-3 gap-2">
          {[
            { label: 'Projects', value: '24', color: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20' },
            { label: 'Tasks', value: '142', color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
            { label: 'Done', value: '37', color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20' },
          ].map((kpi) => (
            <div key={kpi.label} className={`${kpi.bg} rounded-xl p-2.5 text-center`}>
              <p className={`text-lg font-bold ${kpi.color}`}>{kpi.value}</p>
              <p className="text-xs text-slate-500">{kpi.label}</p>
            </div>
          ))}
        </div>
 
        {/* Chart */}
        <div>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-2">This week</p>
          <div className="flex items-end gap-1 h-16" aria-label="Task completion chart" role="img">
            {chartBars.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end justify-center" style={{ height: '48px' }}>
                  <div
                    className={`w-full rounded-t-sm chart-bar ${i === 5 ? 'bg-violet-600' : 'bg-violet-200 dark:bg-violet-800'}`}
                    style={{ height: `${h}%`, animationDelay: `${i * 0.1}s` }}
                  />
                </div>
                <span className="text-xs text-slate-400">{days[i]}</span>
              </div>
            ))}
          </div>
        </div>
 
        {/* Progress bars */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Project health</p>
          {[
            { label: 'Website Rebrand', value: progress1, color: 'bg-violet-600' },
            { label: 'iOS App v2.0', value: progress2, color: 'bg-indigo-500' },
            { label: 'API Migration', value: progress3, color: 'bg-emerald-500' },
          ].map((item) => (
            <div key={item.label}>
              <div className="flex justify-between text-xs text-slate-500 mb-1">
                <span>{item.label}</span>
                <span>{item.value}%</span>
              </div>
              <div className="h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                <div
                  className={`h-full ${item.color} rounded-full transition-all duration-1000 ease-out`}
                  style={{ width: `${item.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
 
        {/* Task list */}
        <div className="space-y-2">
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Recent tasks</p>
          {tasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-2.5 p-2 rounded-lg cursor-pointer transition-colors duration-200 ${activeTask === task.id ? 'bg-violet-50 dark:bg-violet-900/20' : 'hover:bg-slate-50 dark:hover:bg-slate-700/50'}`}
              onClick={() => setActiveTask(activeTask === task.id ? null : task.id)}
            >
              <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 transition-all ${task.done ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 dark:border-slate-600'}`}>
                {task.done && (
                  <svg width="8" height="8" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                )}
              </div>
              <span className={`text-xs flex-1 ${task.done ? 'line-through text-slate-400' : 'text-slate-700 dark:text-slate-300'}`}>
                {task.label}
              </span>
              <span className={`text-xs px-1.5 py-0.5 rounded-md font-medium ${task.color}`}>{task.tag}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
 
export default function Hero() {
  const [demoOpen, setDemoOpen] = useState(false)
 
  return (
    <>
      <section
        className="relative min-h-screen flex items-center bg-linear-to-br from-slate-50 via-white to-violet-50/30 dark:from-slate-900 dark:via-slate-900 dark:to-violet-950/20 pt-16 overflow-hidden"
        aria-label="Hero section"
      >
        {/* Gradient orbs */}
        <div className="absolute top-20 left-10 w-80 h-80 bg-violet-400/20 rounded-full blur-3xl animate-gradient-orb pointer-events-none" aria-hidden="true" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-400/15 rounded-full blur-3xl animate-gradient-orb pointer-events-none" style={{ animationDelay: '3s' }} aria-hidden="true" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-amber-300/10 rounded-full blur-2xl animate-pulse-slow pointer-events-none" aria-hidden="true" />
 
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-20 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <div className="flex flex-col gap-7">
              <div className="animate-fade-in-up">
                <Badge label="✦ Trusted by 10,000+ teams" color="violet" size="md" />
              </div>
 
              <h1
                className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight text-slate-900 dark:text-white animate-fade-in-up delay-100"
                style={{ fontFamily: 'Plus Jakarta Sans' }}
              >
                Ship projects{' '}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-600 to-indigo-500">
                  faster
                </span>{' '}
                as a team
              </h1>
 
              <p className="text-lg text-slate-500 dark:text-slate-400 leading-relaxed max-w-xl animate-fade-in-up delay-200">
                FlowSync brings tasks, timelines, and team communication into a single workspace. Less switching, more shipping.
              </p>
 
              <div className="flex flex-wrap gap-4 animate-fade-in-up delay-300">
                <Link to="/onboarding">
                  <Button variant="primary" size="lg">
                    Start Free Trial
                    <svg className="ml-2" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </Button>
                </Link>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => setDemoOpen(true)}
                  aria-label="Watch product demo video"
                >
                  <svg className="mr-2" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="2"/>
                    <polygon points="10 8 16 12 10 16 10 8" />
                  </svg>
                  Watch Demo
                </Button>
              </div>
 
              {/* Social proof stats */}
              <div className="flex flex-wrap gap-6 pt-2 animate-fade-in-up delay-400">
                {[
                  { label: 'Active Users', value: '10k+' },
                  { label: 'Uptime SLA', value: '99.9%' },
                  { label: 'User Rating', value: '4.9★' },
                ].map((stat, i) => (
                  <div key={i} className="flex flex-col">
                    <span className="text-2xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                      {stat.value}
                    </span>
                    <span className="text-xs text-slate-500">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
 
            {/* Right: animated dashboard */}
            <div className="lg:block animate-fade-in-up delay-300">
              <MiniDashboardMockup />
            </div>
          </div>
        </div>
      </section>
 
      {/* Demo Modal */}
      <Modal isOpen={demoOpen} onClose={() => setDemoOpen(false)} title="FlowSync Product Demo">
        <div className="aspect-video bg-slate-900 rounded-xl flex flex-col items-center justify-center gap-4" aria-label="Demo video placeholder">
          <div className="w-16 h-16 rounded-full bg-violet-600/20 flex items-center justify-center">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="white" aria-hidden="true">
              <polygon points="5 3 19 12 5 21 5 3"/>
            </svg>
          </div>
          <p className="text-slate-400 text-sm">Demo video would play here</p>
          <p className="text-slate-500 text-xs">Duration: 2:34</p>
        </div>
      </Modal>
    </>
)}