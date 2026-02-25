import { motion } from 'framer-motion'
import { FiGithub, FiExternalLink } from 'react-icons/fi'

const projects = [
    {
        title: 'Academia RAG BOT',
        description:
            'Developed a full Retrieval-Augmented Generation system that integrates LLMs with vector search to provide accurate and context-aware responses.',
        features: [
            'Document ingestion pipeline',
            'Text preprocessing & chunking',
            'Embedding generation',
            'Vector indexing with Qdrant',
            'Semantic search system',
            'Context-aware AI responses',
            'Prompt engineering optimization',
        ],
        tech: ['Python', 'FastAPI', 'Qdrant', 'LLMs', 'Vector Embeddings'],
        github: 'https://github.com/kishore77s',
        accent: '#000000',
    },
    {
        title: 'Smart ATS — AI Resume Analyzer',
        description:
            'Developed an AI-powered resume analysis platform that evaluates resumes using NLP and similarity scoring.',
        features: [
            'Resume parsing',
            'Keyword extraction',
            'Skill detection',
            'Cosine similarity scoring',
            'Resume matching system',
            'FastAPI backend',
        ],
        tech: ['Python', 'FastAPI', 'spaCy', 'scikit-learn'],
        github: 'https://github.com/kishore77s',
        accent: '#000000',
    },
    {
        title: 'Multivendor E-Commerce Backend',
        description:
            'Developed a scalable backend system for a multivendor e-commerce platform with role-based access control.',
        features: [
            'User authentication',
            'Vendor management',
            'Product management',
            'Order management',
            'Role-based access control',
            'REST APIs',
        ],
        tech: ['Node.js', 'Express.js', 'MongoDB', 'JWT'],
        github: 'https://github.com/kishore77s',
        accent: '#000000',
    },
    {
        title: 'TeamUp — Project Management',
        description:
            'Real-time project management application with live communication powered by Socket.io.',
        features: [
            'REST APIs',
            'Real-time communication',
            'Socket.io integration',
            'MongoDB database',
        ],
        tech: ['Node.js', 'MongoDB', 'Socket.io'],
        github: 'https://github.com/kishore77s',
        accent: '#000000',
    },
]

const cardVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: (i) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.15, duration: 0.6, ease: 'easeOut' },
    }),
}

export default function Projects() {
    return (
        <section id="projects" className="relative">
            <div className="max-w-7xl mx-auto px-6">
                {/* Section Heading */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.6 }}
                    className="mb-16"
                >
                    
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-[var(--font-heading)] font-bold">
                        FEATURED  <span className="text-black">PROJECTS</span>
                    </h2>
                </motion.div>

                {/* Project Cards */}
                <div className="grid md:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
                        <motion.div
                            key={project.title}
                            custom={i}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-50px' }}
                            variants={cardVariants}
                            className="glass rounded-2xl overflow-hidden card-glow group"
                        >
                            {/* Top accent bar */}
                            <div
                                className="h-1 w-full"
                                
                            />

                            <div className="p-7">
                                {/* Title & Links */}
                                <div className="flex items-start justify-between mb-4">
                                    <h3
                                        className="text-xl font-[var(--font-heading)] font-bold"
                                        style={{ color: project.accent }}
                                    >
                                        {project.title}
                                    </h3>
                                    <div className="flex gap-3">
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-[var(--color-text-secondary)] hover:text-white transition-colors"
                                        >
                                            <FiGithub size={18} />
                                        </a>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className="text-[var(--color-text-secondary)] text-sm leading-relaxed mb-5">
                                    {project.description}
                                </p>

                                {/* Features */}
                                <div className="mb-5">
                                    <p className="text-xs uppercase tracking-wider text-[var(--color-text-secondary)] mb-2 font-medium">
                                        Key Features
                                    </p>
                                    <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5">
                                        {project.features.map((f) => (
                                            <li key={f} className="text-xs text-[var(--color-text-secondary)] flex items-start gap-1.5">
                                                <span style={{ color: project.accent }} className="mt-0.5">▹</span>
                                                {f}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Tech Tags */}
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.map((t) => (
                                        <span key={t} className="tech-tag">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
