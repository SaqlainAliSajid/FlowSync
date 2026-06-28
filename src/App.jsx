import { Suspense, lazy } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
 
const LandingPage = lazy(() => import('./pages/Landingpage'))
const OnboardingPage = lazy(() => import('./pages/Onboardingpage'))
const DashboardPreview = lazy(() => import('./pages/Dashboardpreview'))
 
function LoadingFallback() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 rounded-xl bg-violet-600 flex items-center justify-center animate-pulse">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M13 2L4 14h8l-1 8 9-12h-8l1-8z" fill="white" stroke="white" strokeWidth="0.5"/>
          </svg>
        </div>
        <p className="text-slate-500 dark:text-slate-400 font-medium">Loading FlowSync...</p>
      </div>
    </div>
  )
}
 
export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/dashboard" element={<DashboardPreview />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </ThemeProvider>
  )
}
 
