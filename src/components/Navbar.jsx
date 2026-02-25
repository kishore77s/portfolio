import { motion } from 'framer-motion'

const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Education', href: '#education' },
]

export default function Navbar() {
    return (
        <nav
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 bg-[#252525] border border-[#333] rounded-2xl p-1.5 shadow-2xl flex items-center gap-1.5"
        >
            {/* Left Logo Button */}
            <a
                href="#home"
                className="bg-[#111] text-white hover:bg-black transition-colors rounded-xl px-5 py-2.5 font-bold font-[var(--font-heading)] text-lg flex items-center justify-center"
            >
                K<span className="text-gray-400">.</span>
            </a>

            {/* Inner Links */}
            <div className="flex items-center gap-1">
                {navLinks.map((link) => (
                    <a
                        key={link.name}
                        href={link.href}
                        className="text-sm font-medium text-gray-300 hover:text-white hover:bg-[#333] rounded-xl px-4 py-2.5 transition-all duration-300"
                    >
                        {link.name}
                    </a>
                ))}
            </div>

            {/* Right CTA Button */}
            <a
                href="mailto:kishorekumar792004@gmail.com"
                className="bg-[#EAEAEA] text-black hover:bg-white transition-colors rounded-xl px-6 py-2.5 text-sm font-semibold ml-1"
            >
                Get In Touch
            </a>
        </nav>
    )
}
