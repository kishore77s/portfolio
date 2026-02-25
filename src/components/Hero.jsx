
import { motion, useScroll, useTransform, useMotionTemplate, useSpring } from 'framer-motion'
import { FiServer, FiCpu, FiCode, FiDatabase, FiLayers } from 'react-icons/fi'

const expertiseItems = [
    { icon: <FiServer />, text: 'Backend development with FastAPI & Node.js' },
    { icon: <FiCpu />, text: 'Generative AI & RAG systems' },
    { icon: <FiCode />, text: 'NLP pipelines with spaCy & scikit-learn' },
    { icon: <FiDatabase />, text: 'Vector databases — Qdrant' },
    { icon: <FiLayers />, text: 'REST API design & scalable architecture' },
]

const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.6, ease: 'easeOut' },
    }),
}

const services = []

export default function Hero() {
    const { scrollY, scrollYProgress } = useScroll();
    const HERO_SCROLL_SPRING = { stiffness: 55, damping: 24, mass: 1.4 }
    const TITLE_SCALE_STOPS = [0, 0.55, 0.9, 1]
    const TITLE_SCALE_VALUES = [1, 0.62, 0.62, 1]

    const smoothScrollY = useSpring(scrollY, HERO_SCROLL_SPRING)
    const smoothScrollYProgress = useSpring(scrollYProgress, HERO_SCROLL_SPRING)

    // Animation transformations built upon scroll position
    const bgOpacity = useTransform(smoothScrollY, [0, 220], [0, 0.5]);
    const blur = useTransform(smoothScrollY, [0, 220], [0, 32]);
    const py = useTransform(smoothScrollY, [0, 320], ['3rem', '1.5rem']);
    const titleScale = useTransform(smoothScrollYProgress, TITLE_SCALE_STOPS, TITLE_SCALE_VALUES);

    // Transparent gradient with blur-out at the end
    const background = useMotionTemplate`linear-gradient(to bottom, rgba(249, 248, 246, ${bgOpacity}) 30%, rgba(249, 248, 246, 0.01) 80%, rgba(249, 248, 246, 0) 100%)`;
    const backdropFilter = useMotionTemplate`blur(${blur}px)`;
    const expertiseItemClass = 'flex flex-row items-center gap-8 min-w-max'
    const expertiseTextClass = 'font-grotesk-x-condensed-medium text-[128px] leading-[108.8px] tracking-[-3.1px] text-[#000000] uppercase'

    const renderExpertiseItems = (keyPrefix) => (
        <>
            {expertiseItems.map((item, i) => (
                <span key={`${keyPrefix}-${i}`} className={expertiseItemClass}>
                    <span className="text-3xl md:text-4xl text-black shrink-0">{item.icon}</span>
                    <span className={expertiseTextClass}>{item.text}</span>
                </span>
            ))}
            {expertiseItems.map((item, i) => (
                <span key={`${keyPrefix}-repeat-${i}`} className={expertiseItemClass}>
                    <span className="text-3xl md:text-4xl text-black shrink-0">{item.icon}</span>
                    <span className={expertiseTextClass}>{item.text}</span>
                </span>
            ))}
        </>
    )

    return (
        <section id="home" className="min-h-screen pb-32 flex flex-col relative overflow-hidden bg-transparent text-black">
            {/* Top Massive Header - Animated and Sticky */}
            <motion.div
                className="fixed top-0 left-0 w-full px-6 md:px-12 lg:px-24 flex justify-between items-center z-[100]"
                style={{
                    paddingTop: py,
                    paddingBottom: py,
                    background,
                    backdropFilter,
                    WebkitBackdropFilter: backdropFilter,
                }}
            >
                <motion.h2
                    className="font-grotesk-x-condensed-medium leading-[1] tracking-[0.04em] md:tracking-[-1.6px] uppercase m-0 text-[14vw] md:text-[8vw] whitespace-nowrap"
                    style={{ scale: titleScale, transformOrigin: 'left center' }}
                >
                    KISHORE KUMAR S
                </motion.h2>

            </motion.div>



            {/* Main Content: Two Columns */}
            <div className="flex-1 w-full px-6 md:px-12 lg:px-24 relative flex flex-col lg:flex-row justify-between items-center mt-48 gap-12 lg:gap-24">

                {/* Left Column: Text Content */}
                <div className="w-full lg:w-5/12 px-2 sm:px-3 md:px-4 lg:px-0 lg:pr-10 xl:pr-14">
                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-90px' }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-2xl md:text-4xl font-pp-editorial-ultralight text-[var(--color-text-secondary)] leading-[1.35] md:leading-relaxed mb-8 text-left md:text-justify"
                    >
                        I am a passionate <span className="text-black font-semibold">Software Engineer</span> and{' '}
                        <span className="text-black font-semibold">AI enthusiast</span> specializing in backend systems,
                        AI pipelines, and scalable architecture. I focus on building production-ready, modular, and
                        efficient systems with clean architecture and modern engineering practices.
                    </motion.p>
                </div>


                {/* Right Column: Large Portrait Image */}
                <div className="w-full lg:w-7/12 h-[60vh] lg:h-auto relative overflow-hidden flex justify-end">
                    <motion.img
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        src="/photos/2.jpg"
                        alt="Portrait"
                        className="w-full lg:w-4/5 h-full object-cover grayscale object-top rounded-2xl"
                    />
                </div>
            </div>

            {/* Horizontal marquee expertise items with icons below the hero section */}
            <div className="w-full mt-8 flex flex-col items-center">
                <div className="overflow-x-hidden w-full py-2">
                    <div className="whitespace-nowrap animate-marquee-expertise flex items-center gap-20 md:gap-28">
                        {renderExpertiseItems('top')}
                    </div>
                </div>
                <div className="overflow-x-hidden w-full py-2">
                    <div className="whitespace-nowrap animate-marquee-expertise-reverse flex items-center gap-20 md:gap-28">
                        {renderExpertiseItems('bottom')}
                    </div>
                </div>
            </div>

        </section>
    )
}
