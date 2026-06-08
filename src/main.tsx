import { StrictMode, lazy, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import './index.css'

import { ThemeProvider }      from './lib/theme'
import { SoundProvider }      from './lib/sound'
import { BriefModalProvider } from './lib/briefModal'
import App                    from './App'
import ScrollManager          from './components/ScrollManager'

import {
  ProjectPageSkeleton,
  WorkPageSkeleton,
  GenericPageSkeleton,
} from './components/Skeleton'

const About         = lazy(() => import('./pages/About'))
const WorkPage      = lazy(() => import('./pages/WorkPage'))
const ProjectPage   = lazy(() => import('./pages/ProjectPage'))
const ServicesPage  = lazy(() => import('./pages/ServicesPage'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const CookiePolicy  = lazy(() => import('./pages/CookiePolicy'))
const NotFound      = lazy(() => import('./pages/NotFound'))

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<App />} />

        <Route path="/work" element={
          <Suspense fallback={<WorkPageSkeleton />}>
            <WorkPage />
          </Suspense>
        } />

        <Route path="/work/:id" element={
          <Suspense fallback={<ProjectPageSkeleton />}>
            <ProjectPage />
          </Suspense>
        } />

        <Route path="/about" element={
          <Suspense fallback={<GenericPageSkeleton />}>
            <About />
          </Suspense>
        } />

        <Route path="/services" element={
          <Suspense fallback={<GenericPageSkeleton />}>
            <ServicesPage />
          </Suspense>
        } />

        <Route path="/privacy" element={
          <Suspense fallback={<GenericPageSkeleton />}>
            <PrivacyPolicy />
          </Suspense>
        } />

        <Route path="/cookies" element={
          <Suspense fallback={<GenericPageSkeleton />}>
            <CookiePolicy />
          </Suspense>
        } />

        <Route path="*" element={
          <Suspense fallback={<GenericPageSkeleton />}>
            <NotFound />
          </Suspense>
        } />
      </Routes>
    </AnimatePresence>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <SoundProvider>
        <BriefModalProvider>
          <BrowserRouter>
            <ScrollManager />
            <AnimatedRoutes />
          </BrowserRouter>
        </BriefModalProvider>
      </SoundProvider>
    </ThemeProvider>
  </StrictMode>,
)
