import Nav          from './components/Nav'
import Hero         from './components/Hero'
import Ticker       from './components/Ticker'
import Intro        from './components/Intro'
import Work         from './components/Work'
import Testimonials from './components/Testimonials'
import Process      from './components/Process'
import Services     from './components/Services'
import Contact      from './components/Contact'
import CTA          from './components/CTA'
import Footer       from './components/Footer'

import ScrollProgress  from './components/ScrollProgress'
import Cursor          from './components/Cursor'
import LoadingScreen   from './components/LoadingScreen'
import CookieBanner    from './components/CookieBanner'
import PageTransition  from './components/PageTransition'
import ProjectBriefModal from './components/ProjectBriefModal'
import EasterEgg       from './components/EasterEgg'
import BackToTop       from './components/BackToTop'
import { ToastProvider } from './components/Toast'

export default function App() {
  return (
    <ToastProvider>
      <LoadingScreen />
      <ScrollProgress />
      <Cursor />
      <CookieBanner />
      <ProjectBriefModal />
      <EasterEgg />
      <BackToTop />

      <div className="min-h-screen bg-studio-black text-studio-cream font-body cursor-none">
        <Nav />
        <PageTransition>
          <main>
            <Hero />
            <Ticker />
            <Intro />
            <Work />
            <Testimonials />
            <Process />
            <Services />
            <Contact />
            <CTA />
          </main>
          <Footer />
        </PageTransition>
      </div>
    </ToastProvider>
  )
}
