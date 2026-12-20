import { motion, useScroll, useSpring } from 'framer-motion'
import { Navbar, Catalog, Services, Contact, Footer, FloatingWhatsApp } from './components/Sections.jsx'
import { LangProvider } from './i18n.jsx'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  return (
    <LangProvider>
      <motion.div className="progress" style={{ scaleX: progress }} />
      <Navbar />
      <main>
        <Catalog />
        <Services />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </LangProvider>
  )
}
