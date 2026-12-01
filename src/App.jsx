import { useEffect, useState } from 'react'
import { startScroll, lenis, ScrollTrigger } from './lib/motion'
import { profile } from './data'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import About from './components/About'
import Work from './components/Work'
import Journey from './components/Journey'
import Skills from './components/Skills'
import Milestones from './components/Milestones'
import Contact from './components/Contact'
import ResumePage from './components/ResumePage'

const BASE = import.meta.env.BASE_URL
const load = (src) => new Promise((r) => { const i = new Image(); i.onload = i.onerror = r; i.src = src })

export default function App() {
  const [route, setRoute] = useState(() => (window.location.pathname === '/resume' ? '/resume' : '/'))
  const [loaded, setLoaded] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const onPop = () => setRoute(window.location.pathname === '/resume' ? '/resume' : '/')
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = (path) => {
    if (path !== window.location.pathname) window.history.pushState({}, '', path)
    setRoute(path)
    window.scrollTo(0, 0)
  }

  useEffect(() => {
    if (route === '/resume') return
    startScroll()
    const t0 = performance.now()
    Promise.all([
      document.fonts?.ready,
      load(BASE + profile.avatar),
      load(`${BASE}img/sourav/4.png`),
    ]).then(() => setTimeout(() => setLoaded(true), Math.max(0, 1500 - (performance.now() - t0))))
  }, [route])

  const finish = () => { setReady(true); lenis?.start(); ScrollTrigger.refresh() }

  if (route === '/resume') {
    return <ResumePage onBack={() => navigate('/')} />
  }

  return (
    <>
      {!ready && <Loader done={loaded} onFinish={finish} />}
      <Nav ready={ready} onNavigate={navigate} />
      <main>
        <Hero ready={ready} />
        <About />
        <Work />
        <Journey />
        <Skills />
        <Milestones />
        <Contact />
      </main>
    </>
  )
}
