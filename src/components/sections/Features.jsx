import { features } from '../../data/landingData'
import SectionWrapper from '../layout/SectionWrapper'
 
export default function Features() {
  return (
    <SectionWrapper id="features" background="default">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider mb-3">
          Features & benefits
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          One workspace, zero silos
        </h2>
        <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          Every feature in FlowSync was designed to reduce friction — so your team spends time doing, not coordinating.
        </p>
      </div>
 
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((feature, index) => (
          <div
            key={feature.id}
            className="scroll-animate group bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl p-6 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 hover:border-violet-200 dark:hover:border-violet-700"
            style={{ transitionDelay: `${index * 0.08}s` }}
          >
            <div className={`w-11 h-11 ${feature.iconBg} rounded-xl flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform duration-300`}>
              <span aria-hidden="true">{feature.icon}</span>
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2" style={{ fontFamily: 'Plus Jakarta Sans' }}>
              {feature.title}
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
 
      {/* Bottom banner */}
      <div className="mt-16 bg-linear-to-r from-violet-600 to-indigo-600 rounded-2xl p-8 md:p-10 text-center text-white">
        <h3 className="text-2xl md:text-3xl font-bold mb-3" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Ready to supercharge your workflow?
        </h3>
        <p className="text-violet-100 mb-6 max-w-md mx-auto">
          Join 10,000+ teams already using FlowSync to ship on time, every time.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="/onboarding"
            className="inline-flex items-center gap-2 bg-white text-violet-700 hover:bg-violet-50 font-semibold px-6 py-3 rounded-xl transition-colors duration-200 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-violet-600"
          >
            Start for free
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <p className="text-violet-200 text-sm">No credit card required · 14-day trial</p>
        </div>
      </div>
    </SectionWrapper>
  )
}
 
