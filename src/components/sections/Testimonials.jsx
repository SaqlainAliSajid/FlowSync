import { testimonials } from '../../data/landingData'
import SectionWrapper from '../layout/SectionWrapper'
import Avatar from '../ui/Avatar'
 
function StarRating({ rating }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill={i < rating ? '#F59E0B' : '#E2E8F0'}
          aria-hidden="true"
        >
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
        </svg>
      ))}
    </div>
  )
}
 
export default function Testimonials() {
  return (
    <SectionWrapper id="testimonials" background="subtle">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider mb-3">
          Social proof
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Loved by teams worldwide
        </h2>
        <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          Thousands of teams trust FlowSync to coordinate their most important work.
        </p>
      </div>
 
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map((t, index) => (
          <div
            key={t.id}
            className="scroll-animate bg-white dark:bg-slate-800 rounded-2xl p-7 border border-slate-100 dark:border-slate-700 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
            style={{ transitionDelay: `${index * 0.12}s` }}
          >
            <StarRating rating={t.rating} />
 
            {/* Quote mark */}
            <svg className="w-8 h-8 text-violet-200 dark:text-violet-800 mt-4 mb-3 shrink-0" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
 
            <blockquote className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed flex-1 italic">
              "{t.quote}"
            </blockquote>
 
            <div className="flex items-center gap-3 mt-6 pt-5 border-t border-slate-100 dark:border-slate-700">
              <Avatar
                initials={t.initials}
                color={t.avatarColor}
                size="md"
                aria-label={`${t.name}'s avatar`}
              />
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">{t.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t.role} · {t.company}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
 
      {/* Trust bar */}
      <div className="mt-14 flex flex-wrap items-center justify-center gap-8 md:gap-12">
        <p className="text-sm text-slate-400 w-full text-center mb-2">
          Trusted by teams at
        </p>
        {['Acme Corp', 'Briidge Labs', 'Stacklane AI', 'Driftwave', 'Nexus Studios'].map((company) => (
          <span
            key={company}
            className="text-slate-300 dark:text-slate-600 font-bold text-sm md:text-base tracking-tight select-none"
            aria-label={company}
          >
            {company}
          </span>
        ))}
      </div>
    </SectionWrapper>
  )
}
 
