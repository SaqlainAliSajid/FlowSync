import { useEffect, useRef, useState } from 'react'
 
export default function ProgressBar({
  value = 0,
  color = 'violet',
  animated = true,
  showLabel = false,
  height = 'md',
  className = '',
  label,
}) {
  const [width, setWidth] = useState(0)
  const ref = useRef(null)
 
  const colors = {
    violet: 'bg-violet-600',
    indigo: 'bg-indigo-600',
    amber: 'bg-amber-500',
    green: 'bg-emerald-500',
    red: 'bg-red-500',
    blue: 'bg-blue-500',
    gradient: 'bg-gradient-to-r from-violet-600 to-indigo-500',
  }
 
  const heights = {
    xs: 'h-1',
    sm: 'h-1.5',
    md: 'h-2',
    lg: 'h-3',
    xl: 'h-4',
  }
 
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(Math.min(100, Math.max(0, value))), 100)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )
 
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [value])
 
  const clampedValue = Math.min(100, Math.max(0, value))
 
  return (
    <div className={`w-full ${className}`} ref={ref}>
      {(label || showLabel) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && <span className="text-xs font-medium text-slate-600 dark:text-slate-400">{label}</span>}
          {showLabel && <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{clampedValue}%</span>}
        </div>
      )}
      <div
        className={`w-full bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden ${heights[height]}`}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={label || `Progress: ${clampedValue}%`}
      >
        <div
          className={`${heights[height]} ${colors[color]} rounded-full ${animated ? 'transition-all duration-1000 ease-out' : ''}`}
          style={{ width: animated ? `${width}%` : `${clampedValue}%` }}
        />
      </div>
    </div>
  )
}
 
