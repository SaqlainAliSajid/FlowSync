import { useState } from 'react'
import { Link } from 'react-router-dom'
import { pricingPlans } from '../../data/landingData'
import SectionWrapper from '../layout/SectionWrapper'
import Toggle from '../ui/Toggle'
import Badge from '../ui/Badge'
import Button from '../ui/Button'
 
function CheckIcon({ included }) {
  return included ? (
    <svg className="w-4 h-4 text-emerald-500 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  ) : (
    <svg className="w-4 h-4 text-slate-300 dark:text-slate-600 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  )
}
 
export default function Pricing() {
  const [isAnnual, setIsAnnual] = useState(false)
 
  return (
    <SectionWrapper id="pricing" background="default">
      <div className="text-center mb-10">
        <p className="text-sm font-semibold text-violet-600 dark:text-violet-400 uppercase tracking-wider mb-3">
          Pricing
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white" style={{ fontFamily: 'Plus Jakarta Sans' }}>
          Simple, transparent pricing
        </h2>
        <p className="mt-4 text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          No hidden fees, no per-seat surprises. Pick the plan that fits your team and upgrade when you're ready.
        </p>
      </div>
 
      {/* Billing toggle */}
      <div className="flex items-center justify-center gap-4 mb-12">
        <Toggle
          checked={isAnnual}
          onChange={setIsAnnual}
          labelLeft="Monthly"
          labelRight="Annual"
          id="billing-toggle"
        />
        {isAnnual && (
          <Badge label="Save 20%" color="green" size="md" />
        )}
      </div>
 
      {/* Pricing cards */}
      <div className="grid md:grid-cols-3 gap-6 items-start">
        {pricingPlans.map((plan, index) => (
          <div
            key={plan.id}
            className={`
              scroll-animate relative rounded-2xl border p-7 transition-all duration-300
              ${plan.popular
                ? 'border-violet-500 dark:border-violet-400 shadow-xl shadow-violet-100 dark:shadow-violet-900/20 scale-105 bg-white dark:bg-slate-800'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:shadow-lg hover:-translate-y-1'
              }
            `}
            style={{ transitionDelay: `${index * 0.1}s` }}
          >
            {/* Popular badge */}
            {plan.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <Badge label="Most Popular" color="violet" size="md" />
              </div>
            )}
 
            {/* Plan header */}
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-1" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                {plan.name}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                {plan.description}
              </p>
            </div>
 
            {/* Price */}
            <div className="mb-6">
              <div className="flex items-end gap-1">
                <span className="text-4xl font-bold text-slate-900 dark:text-white price-transition" style={{ fontFamily: 'Plus Jakarta Sans' }}>
                  ${isAnnual ? plan.annualPrice : plan.monthlyPrice}
                </span>
                {(isAnnual ? plan.annualPrice : plan.monthlyPrice) > 0 && (
                  <span className="text-slate-500 dark:text-slate-400 text-sm mb-1.5">/month</span>
                )}
              </div>
              {isAnnual && plan.monthlyPrice > 0 && (
                <p className="text-xs text-slate-400 mt-1">
                  <span className="line-through">${plan.monthlyPrice}/mo</span>
                  {' '}billed annually
                </p>
              )}
              {(isAnnual ? plan.annualPrice : plan.monthlyPrice) === 0 && (
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Free forever</p>
              )}
            </div>
 
            {/* Feature list */}
            <ul className="space-y-3 mb-7" role="list">
              {plan.features.map((feature, i) => (
                <li key={i} className="flex items-center gap-2.5">
                  <CheckIcon included={feature.included} />
                  <span className={`text-sm ${feature.included ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400 dark:text-slate-600 line-through'}`}>
                    {feature.text}
                  </span>
                </li>
              ))}
            </ul>
 
            {/* CTA */}
            <Link to="/onboarding" className="block">
              <Button
                variant={plan.ctaVariant}
                size="md"
                className="w-full"
                aria-label={`${plan.cta} - ${plan.name} plan`}
              >
                {plan.cta}
              </Button>
            </Link>
          </div>
        ))}
      </div>
 
      {/* Enterprise callout */}
      <div className="mt-10 text-center">
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Need a custom plan for 200+ users?{' '}
          <a
            href="#contact"
            className="text-violet-600 dark:text-violet-400 font-semibold hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Talk to our sales team →
          </a>
        </p>
      </div>
    </SectionWrapper>
  )
}
 
