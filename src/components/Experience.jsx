import { motion } from 'framer-motion'
import { FiAward, FiBookOpen, FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi'

const responsibilities = [
    'Developed backend APIs for production systems',
    'Integrated databases and optimized queries',
    'Optimized backend performance and response times',
    'Implemented scalable backend logic and architecture',
    'Improved system reliability and uptime',
    'Debugged and resolved production system issues',
]

export default function Experience() {
    return (
        <section id="experience" className="relative">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-[var(--font-heading)] font-bold">
                        EXPERIENCE <span className="text-black">& EDUCATION</span>
                    </h2>
                </motion.div>

                <div className="grid lg:grid-cols-2 gap-8 lg:gap-10 items-start">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.7 }}
                        className="glass rounded-2xl p-8 card-glow h-full"
                    >
                        <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-secondary)] mb-4">
                            Experience
                        </p>

                        <div className="mb-6">
                            <h3 className="text-2xl font-[var(--font-heading)] font-bold text-black mb-2">
                                Software Developer Intern
                            </h3>
                            <div className="flex flex-wrap gap-4 text-sm text-[var(--color-text-secondary)]">
                                <span className="flex items-center gap-2">
                                    <FiBriefcase className="text-[var(--color-accent)]" />
                                    Interrain Intelligence Pvt Ltd
                                </span>
                                <span className="flex items-center gap-2">
                                    <FiCalendar className="text-[var(--color-accent-purple)]" />
                                    Sep 2024 - Dec 2024
                                </span>
                                <span className="flex items-center gap-2">
                                    <FiMapPin className="text-[var(--color-accent-cyan)]" />
                                    India
                                </span>
                            </div>
                        </div>

                        <ul className="space-y-3">
                            {responsibilities.map((item, i) => (
                                <motion.li
                                    key={item}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08, duration: 0.4 }}
                                    className="flex items-start gap-3 text-[var(--color-text-secondary)] text-sm"
                                >
                                    <span className="text-[var(--color-accent)] mt-1 flex-shrink-0">{'>'}</span>
                                    {item}
                                </motion.li>
                            ))}
                        </ul>
                    </motion.div>

                    <motion.div
                        id="education"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.7 }}
                        className="glass rounded-2xl p-8 card-glow h-full"
                    >
                        <p className="text-xs uppercase tracking-[0.18em] text-[var(--color-text-secondary)] mb-4">
                            Education
                        </p>

                        <div className="w-14 h-14 rounded-2xl flex items-center justify-center  text-[var(--color-accent)] text-2xl mb-6">
                            <FiBookOpen />
                        </div>

                        <h3 className="text-2xl font-[var(--font-heading)] font-bold text-black mb-2">
                            Bachelor of Engineering
                        </h3>
                        <p className="text-lg text-[var(--color-accent-purple)] font-medium mb-4">
                            Computer Science and Engineering
                        </p>

                        <div className="space-y-3 mb-6">
                            <div className="flex items-center gap-3 text-[var(--color-text-secondary)]">
                                <FiBookOpen className="text-[var(--color-accent)] flex-shrink-0" />
                                <span>KCG College of Technology, Chennai</span>
                            </div>
                            <div className="flex items-center gap-3 text-[var(--color-text-secondary)]">
                                <FiCalendar className="text-[var(--color-accent-purple)] flex-shrink-0" />
                                <span>2022 - 2026</span>
                            </div>
                            <div className="flex items-center gap-3 text-[var(--color-text-secondary)]">
                                <FiAward className="text-[var(--color-accent-cyan)] flex-shrink-0" />
                                <span>
                                    CGPA: <span className="text-black font-bold text-lg">8.25</span>
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    )
}
