import { useState, useEffect } from 'react'
import { AnimatePresence } from 'framer-motion'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Experience from './components/Experience'
import Footer from './components/Footer'
import Loader from './components/Loader'

export default function App() {
    const [loading, setLoading] = useState(true);

    // Prevent scrolling behind the loader
    useEffect(() => {
        if (loading) {
            document.body.style.overflow = 'hidden';
            window.scrollTo(0, 0);
        } else {
            document.body.style.overflow = 'auto';
        }
    }, [loading]);

    return (
        <div className="relative min-h-screen bg-[var(--color-bg-primary)]">
            <AnimatePresence mode="wait">
                {loading && <Loader onComplete={() => setLoading(false)} />}
            </AnimatePresence>

            {/* Content mounts behind loader, and loader slides up to reveal it */}
            <div className={`${loading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}>
                <main>
                    <Hero />
                    <About />
                    <Skills />
                    <Projects />
                    <Experience />
                </main>
                <Footer />
            </div>
        </div>
    )
}
