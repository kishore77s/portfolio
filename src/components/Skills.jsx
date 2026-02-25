import { motion } from 'framer-motion'
import { FiServer, FiCpu, FiCode, FiMonitor, FiDatabase, FiTool } from 'react-icons/fi'

const categories = [
    {
        title: 'Backend Development',
        icon: FiServer,
        focus: 'APIs, auth, and scalable services',
        skills: ['FastAPI', 'Node.js', 'Express.js', 'REST API Development', 'JWT Authentication'],
    },
    {
        title: 'AI & Machine Learning',
        icon: FiCpu,
        focus: 'LLMs, retrieval, and NLP pipelines',
        skills: ['RAG Systems', 'LLMs', 'NLP', 'Text Embeddings', 'Semantic Search', 'Prompt Engineering'],
    },
    {
        title: 'Programming Languages',
        icon: FiCode,
        focus: 'Core languages used across projects',
        skills: ['Python', 'JavaScript', 'TypeScript', 'Java'],
    },
    {
        title: 'Frontend',
        icon: FiMonitor,
        focus: 'Interactive UI and responsive web apps',
        skills: ['React.js', 'Next.js', 'Tailwind CSS', 'Flutter'],
    },
    {
        title: 'Databases',
        icon: FiDatabase,
        focus: 'Document, realtime, and vector storage',
        skills: ['MongoDB', 'Firebase', 'Qdrant Vector DB'],
    },
    {
        title: 'Tools & Platforms',
        icon: FiTool,
        focus: 'Deployment, collaboration, and workflow',
        skills: ['Docker', 'Git', 'Railway', 'Postman', 'Jupyter Notebook'],
    },
]

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.55, ease: 'easeOut' },
    }),
}

export default function Skills() {
    return (
        <section id="skills" className="relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    className="mb-14 text-center md:text-left"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-[var(--font-heading)] font-bold">
                        TECH <span className="text-black">STACK</span>
                    </h2>
                    <p className="mt-4 text-sm md:text-base text-[var(--color-text-secondary)] max-w-2xl mx-auto md:mx-0">
                        Structured by category for quick scanning, with clean boxes and consistent alignment.
                    </p>
                </motion.div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                    {categories.map((cat, i) => (
                        <motion.div
                            key={cat.title}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-50px' }}
                            variants={cardVariants}
                            className="group h-full rounded-3xl border border-black/10 bg-white/70 p-6 md:p-7 backdrop-blur-md shadow-[0_10px_30px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.1)]"
                        >
                            <div className="mb-5 flex items-start justify-between gap-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-11 h-11 rounded-xl flex items-center justify-center text-lg bg-black text-white shadow-sm">
                                        <cat.icon />
                                    </div>
                                    <div>
                                        <h3 className="font-[var(--font-heading)] font-semibold text-base md:text-lg text-black leading-tight">
                                            {cat.title}
                                        </h3>
                                        <p className="text-xs md:text-sm text-black/60 mt-1">{cat.focus}</p>
                                    </div>
                                </div>
                                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-black/45">
                                    {cat.skills.length} items
                                </span>
                            </div>

                            <ul className="grid gap-2.5">
                                {cat.skills.map((skill) => (
                                    <li
                                        key={skill}
                                        className=" px-3.5 py-2.5 text-[13px] md:text-sm font-medium text-black/80 leading-snug"
                                    >
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
