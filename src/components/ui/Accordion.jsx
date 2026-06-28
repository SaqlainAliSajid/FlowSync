import { useState } from 'react'
 
export default function Accordion({ items, className = '' }) {
  const [openIndex, setOpenIndex] = useState(null)
 
  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index)
  }
 
  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, index) => {
        const isOpen = openIndex === index
        const headingId = `accordion-heading-${index}`
        const panelId = `accordion-panel-${index}`
 
        return (
          <div
            key={item.id || index}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden transition-all duration-300"
          >
            <button
              id={headingId}
              onClick={() => toggle(index)}
              aria-expanded={isOpen}
              aria-controls={panelId}
              className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-inset"
            >
              <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm md:text-base pr-4">
                {item.question}
              </span>
              <span
                className={`shrink-0 w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 ${
                  isOpen
                    ? 'bg-violet-600 text-white rotate-45'
                    : 'bg-slate-100 dark:bg-slate-700 text-slate-500 dark:text-slate-400'
                }`}
                aria-hidden="true"
              >
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M12 5v14M5 12h14"/>
                </svg>
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={headingId}
              className={`accordion-content ${isOpen ? 'open' : ''}`}
            >
              <p className="px-6 pb-5 text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {item.answer}
              </p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
 
