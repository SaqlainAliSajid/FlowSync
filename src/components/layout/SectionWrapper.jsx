import { useScrollAnimation } from '../../hooks/useScrollAnimation'
 
export default function SectionWrapper({
  children,
  id,
  className = '',
  innerClassName = '',
  animate = true,
  background = 'default',
}) {
  const ref = useScrollAnimation()
 
  const backgrounds = {
    default: 'bg-white dark:bg-slate-900',
    subtle: 'bg-slate-50 dark:bg-slate-900/50',
    muted: 'bg-slate-100/60 dark:bg-slate-800/30',
    gradient: 'bg-gradient-to-b from-white to-slate-50 dark:from-slate-900 dark:to-slate-800/50',
    dark: 'bg-slate-900 dark:bg-slate-950',
  }
 
  return (
    <section
      id={id}
      className={`${backgrounds[background]} ${className}`}
      ref={animate ? ref : undefined}
    >
      <div
        className={`max-w-7xl mx-auto px-6 md:px-12 lg:px-24 py-20 ${innerClassName} ${animate ? 'scroll-animate' : ''}`}
      >
        {children}
      </div>
    </section>
  )
}
 
