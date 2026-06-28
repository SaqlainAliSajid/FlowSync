export default function Card({
  children,
  className = '',
  hover = true,
  padding = true,
  onClick,
  role,
  tabIndex,
  'aria-label': ariaLabel,
}) {
  const baseClasses = `
    bg-white dark:bg-slate-800
    rounded-2xl
    border border-slate-100 dark:border-slate-700
    shadow-md
    transition-all duration-300
    ${hover ? 'hover:shadow-xl hover:-translate-y-1' : ''}
    ${padding ? 'p-6' : ''}
    ${onClick ? 'cursor-pointer' : ''}
    ${className}
  `
 
  return (
    <div
      className={baseClasses}
      onClick={onClick}
      role={role}
      tabIndex={tabIndex}
      aria-label={ariaLabel}
    >
      {children}
    </div>
  )
}
 
