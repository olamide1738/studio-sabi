import Nav            from './Nav'
import Footer         from './Footer'
import PageTransition from './PageTransition'
import BackToTop      from './BackToTop'

export default function PageLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-studio-black text-studio-cream font-body cursor-none">
      <Nav />
      <main className="pt-[4rem]">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <BackToTop />
    </div>
  )
}
