export default function Avatar({
  initials,
  name,
  size = 'md',
  color,
  className = '',
  'aria-label': ariaLabel,
}) {
  // Auto-generate color from name if not provided
  const getColorFromName = (str) => {
    const colors = [
      'bg-violet-600',
      'bg-indigo-600',
      'bg-blue-600',
      'bg-emerald-600',
      'bg-amber-500',
      'bg-rose-500',
      'bg-pink-500',
      'bg-teal-600',
    ]
    let hash = 0
    for (let i = 0; i < (str || '').length; i++) {
      hash = str.charCodeAt(i) + ((hash << 5) - hash)
    }
    return colors[Math.abs(hash) % colors.length]
  }
 
  const getInitials = (name) => {
    if (initials) return initials
    if (!name) return '?'
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }
 
  const sizes = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-12 h-12 text-base',
    xl: 'w-16 h-16 text-lg',
    '2xl': 'w-20 h-20 text-xl',
  }
 
  const bgColor = color || getColorFromName(name || initials || '')
  const displayInitials = getInitials(name)
 
  return (
    <div
      className={`
        ${sizes[size]}
        ${bgColor}
        rounded-full
        flex items-center justify-center
        text-white font-bold
        shrink-0
        ${className}
      `}
      aria-label={ariaLabel || name || `Avatar: ${displayInitials}`}
      role="img"
    >
      {displayInitials}
    </div>
  )
}