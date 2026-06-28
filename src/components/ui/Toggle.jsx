export default function Toggle({
  checked,
  onChange,
  label,
  labelLeft,
  labelRight,
  size = 'md',
  id,
  disabled = false,
}) {
  const toggleId = id || `toggle-${Math.random().toString(36).substr(2, 9)}`
 
  const sizes = {
    sm: { track: 'w-8 h-4', thumb: 'w-3 h-3', translate: 'translate-x-4' },
    md: { track: 'w-11 h-6', thumb: 'w-5 h-5', translate: 'translate-x-5' },
    lg: { track: 'w-14 h-7', thumb: 'w-6 h-6', translate: 'translate-x-7' },
  }
 
  const s = sizes[size]
 
  return (
    <div className="flex items-center gap-3">
      {labelLeft && (
        <span className={`text-sm font-medium ${!checked ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400 dark:text-slate-500'} transition-colors`}>
          {labelLeft}
        </span>
      )}
      <button
        type="button"
        role="switch"
        id={toggleId}
        aria-checked={checked}
        aria-label={label || `Toggle ${checked ? 'on' : 'off'}`}
        onClick={() => !disabled && onChange(!checked)}
        disabled={disabled}
        className={`
          relative inline-flex shrink-0 items-center rounded-full
          transition-all duration-300 focus:outline-none
          focus-visible:ring-2 focus-visible:ring-violet-500 focus-visible:ring-offset-2
          disabled:opacity-50 disabled:cursor-not-allowed
          ${s.track}
          ${checked ? 'bg-violet-600' : 'bg-slate-200 dark:bg-slate-600'}
        `}
      >
        <span
          className={`
            inline-block rounded-full bg-white shadow-sm
            transform transition-transform duration-300 ease-spring
            ${s.thumb}
            ${checked ? s.translate : 'translate-x-0.5'}
          `}
          aria-hidden="true"
        />
      </button>
      {labelRight && (
        <span className={`text-sm font-medium ${checked ? 'text-slate-900 dark:text-slate-100' : 'text-slate-400 dark:text-slate-500'} transition-colors`}>
          {labelRight}
        </span>
      )}
      {label && !labelLeft && !labelRight && (
        <label htmlFor={toggleId} className="text-sm font-medium text-slate-700 dark:text-slate-300 cursor-pointer">
          {label}
        </label>
      )}
    </div>
  )
}
 
