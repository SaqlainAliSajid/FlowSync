import { productOverview } from '../../data/landingData'
import SectionWrapper from '../layout/SectionWrapper'
import Card from '../ui/Card'
 
export default function ProductOverview() {
  return (
    <SectionWrapper id="product" background="subtle">
      <div className="text-center mb-14">
        <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider mb-3">
          Core capabilities
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Everything your team needs to ship faster
        </h2>
        <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          Three pillars that hold every high-performing team together — built natively into FlowSync.
        </p>
      </div>
 
      <div className="grid md:grid-cols-3 gap-8">
        {productOverview.map((item, index) => (
          <div
            key={item.id}
            className="scroll-animate"
            style={{ transitionDelay: `${index * 0.1}s` }}
          >
            <Card className="h-full group hover:border-violet-200 dark:hover:border-violet-700 border border-slate-100 dark:border-slate-700">
              <div className={`w-12 h-12 ${item.iconBg} rounded-xl flex items-center justify-center text-2xl mb-5 group-hover:scale-110 transition-transform duration-300`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                {item.title}
              </h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-5">
                {item.description}
              </p>
              <a
                href={item.link}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-600 dark:text-violet-400 hover:text-violet-700 dark:hover:text-violet-300 transition-colors group/link focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
              >
                Learn more
                <svg
                  className="w-4 h-4 group-hover/link:translate-x-1 transition-transform duration-200"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </a>
            </Card>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
 
