export default function StepIndicator({ steps, currentStep }) {
  const progress = ((currentStep - 1) / (steps.length - 1)) * 100
 
  return (
    <div className="w-full">
      <div className="relative flex items-center justify-between mb-3">
        {/* Progress line background */}
        <div className="absolute left-0 right-0 h-0.5 bg-slate-200 dark:bg-slate-700 top-4 z-0" />
        {/* Progress line fill */}
        <div
          className="absolute left-0 h-0.5 bg-violet-600 top-4 z-0 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
 
        {steps.map((step, index) => {
          const stepNum = index + 1
          const isCompleted = stepNum < currentStep
          const isActive = stepNum === currentStep
          const isUpcoming = stepNum > currentStep
 
          return (
            <div key={index} className="relative z-10 flex flex-col items-center">
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                  transition-all duration-300 border-2
                  ${isCompleted
                    ? 'bg-violet-600 border-violet-600 text-white'
                    : isActive
                      ? 'bg-white dark:bg-slate-900 border-violet-600 text-violet-600'
                      : 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 text-slate-400'
                  }
                `}
                aria-label={`Step ${stepNum}: ${step}${isCompleted ? ' (completed)' : isActive ? ' (current)' : ''}`}
              >
                {isCompleted ? (
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                ) : (
                  stepNum
                )}
              </div>
            </div>
          )
        })}
      </div>
 
      {/* Step labels */}
      <div className="flex items-start justify-between">
        {steps.map((step, index) => {
          const stepNum = index + 1
          const isCompleted = stepNum < currentStep
          const isActive = stepNum === currentStep
 
          return (
            <div key={index} className="flex flex-col items-center" style={{ width: `${100 / steps.length}%` }}>
              <span
                className={`text-xs font-medium text-center transition-colors duration-300 ${
                  isActive
                    ? 'text-violet-600 dark:text-violet-400'
                    : isCompleted
                      ? 'text-slate-600 dark:text-slate-400'
                      : 'text-slate-400 dark:text-slate-600'
                }`}
              >
                {step}
              </span>
            </div>
          )
        })}
      </div>
 
      {/* Progress bar */}
      <div className="mt-4 h-1 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-linear-to-r from-violet-600 to-indigo-500 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        />
      </div>
    </div>
  )
}
 
