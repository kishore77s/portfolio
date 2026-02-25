import { FiArrowUp, FiGithub, FiLinkedin } from 'react-icons/fi'

export default function Footer() {
    const year = new Date().getFullYear()

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <footer className="mt-24 min-h-[75vh]">
            <div className="max-w-[1700px] mx-auto px-6 md:px-10 lg:px-16 py-10 md:py-14 lg:py-16 min-h-[75vh] flex flex-col">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6 md:mb-8 text-center sm:text-left">
                    <p className="text-[11px] md:text-xs uppercase tracking-[0.22em] text-black/55">
                        Get In Touch
                    </p>
                    <a
                        href="mailto:kishorekumar792004@gmail.com"
                        className="text-[11px] md:text-xs uppercase tracking-[0.18em] text-black/75 hover:text-black transition-colors"
                    >
                        Email
                    </a>
                </div>

                <div className="mt-auto">
                    <div className="h-20 md:h-28 lg:h-36" aria-hidden="true" />

                    <div className="max-w-[900px] text-center md:text-left">
                        <div className="mb-4 md:mb-6">
                            <p className="text-[11px] md:text-xs uppercase tracking-[0.22em] text-black/55">Email</p>
                            <a
                                href="mailto:kishorekumar792004@gmail.com"
                                className="inline-block mt-3 text-4xl sm:text-5xl lg:text-[4.2rem] leading-[0.92] font-pp-editorial-ultralight text-black hover:text-black/75 transition-colors break-all"
                            >
                                kishorekumar792004@gmail.com
                            </a>
                        </div>

                        <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-10 md:mt-12">
                            <a
                                href="https://linkedin.com/in/kishore-79s"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm uppercase tracking-[0.12em] text-black hover:bg-black hover:text-white transition-all"
                            >
                                <FiLinkedin size={16} />
                                LinkedIn
                            </a>
                            <a
                                href="https://github.com/kishore77s"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm uppercase tracking-[0.12em] text-black hover:bg-black hover:text-white transition-all"
                            >
                                <FiGithub size={16} />
                                GitHub
                            </a>
                        </div>
                    </div>

                    <div className="mt-24 md:mt-32 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-center sm:text-left">
                        <p className="text-xs sm:text-sm text-black/60">
                            Copyright {year} Kishore Kumar S
                        </p>
                        <button
                            type="button"
                            onClick={scrollToTop}
                            className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors mx-auto sm:mx-0"
                            aria-label="Back to top"
                        >
                            <FiArrowUp size={16} />
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    )
}
