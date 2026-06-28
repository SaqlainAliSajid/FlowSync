import { useState, useMemo } from 'react'
import { faqs } from '../../data/landingData'
import SectionWrapper from '../layout/SectionWrapper'
import Accordion from '../ui/Accordion'
 
export default function FAQ() {
  const [search, setSearch] = useState('')
 
  const filtered = useMemo(() => {
    if (!search.trim()) return faqs
    const q = search.toLowerCase()
    return faqs.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
    )
  }, [search])
 
  return (
    <SectionWrapper id="faq" background="subtle">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider mb-3">
            FAQ
          </p>
          <h2
            className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white"
            style={{ fontFamily: 'Plus Jakarta Sans' }}
          >
            Questions we hear all the time
          </h2>
          <p className="mt-4 text-slate-500 dark:text-slate-400 leading-relaxed">
            Can't find what you're looking for?{' '}
            <a
              href="#contact"
              className="text-violet-600 dark:text-violet-400 font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
            >
              Ask us directly.
            </a>
          </p>
        </div>
 
        {/* Search */}
        <div className="relative mb-8">
          <div
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <input
            type="search"
            id="faq-search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search FAQs..."
            aria-label="Search frequently asked questions"
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 text-sm focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent transition-all"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 flex items-center justify-center rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
              aria-label="Clear search"
            >
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          )}
        </div>
 
        {/* Results */}
        {filtered.length > 0 ? (
          <Accordion items={filtered} />
        ) : (
          <div className="text-center py-14">
            <div className="w-14 h-14 bg-slate-100 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-slate-400"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </div>
            <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">
              No results for "{search}"
            </p>
            <p className="text-sm text-slate-400">
              Try a different keyword or{' '}
              <button
                onClick={() => setSearch('')}
                className="text-violet-600 dark:text-violet-400 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
              >
                clear the search
              </button>
            </p>
          </div>
        )}
      </div>
    </SectionWrapper>
  )
}
 
