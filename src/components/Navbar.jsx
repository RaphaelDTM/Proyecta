import { useState } from 'react'
import logoImg from '../../img/Logo.png'

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)

    const navLinks = [
        { name: 'Inicio', href: '#inicio' },
        { name: 'Nosotros', href: '#nosotros' },
        { name: 'Servicios', href: '#servicios' },
        { name: '¿Por Qué Elegirnos?', href: '#impacto' },
        { name: 'Contacto', href: '#contacto' },
    ]

    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <div className="flex-shrink-0">
                        <a href="#inicio" className="flex items-center gap-3">
                            <img
                                src={logoImg}
                                alt="Proyecta Fundación Social Logo"
                                className="h-14 w-auto"
                            />
                            <span className="text-2xl font-bold">
                                <span className="text-primary">PROYECTA</span>
                                <span className="text-secondary"> Fundación Social</span>
                            </span>
                        </a>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="text-secondary hover:text-primary transition-colors duration-300 font-medium"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contacto"
                            className="bg-primary text-white px-6 py-2.5 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
                        >
                            Contáctanos
                        </a>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="text-secondary hover:text-primary focus:outline-none"
                            aria-label="Toggle menu"
                        >
                            <svg
                                className="h-6 w-6"
                                fill="none"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {isMenuOpen ? (
                                    <path d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-200">
                    <div className="px-2 pt-2 pb-3 space-y-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="block px-3 py-2 text-secondary hover:text-primary hover:bg-gray-50 rounded-md font-medium transition-colors duration-300"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#contacto"
                            className="block mx-3 mt-2 bg-primary text-white px-6 py-2.5 rounded-lg font-semibold text-center hover:bg-opacity-90 transition-all duration-300"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Contáctanos
                        </a>
                    </div>
                </div>
            )}
        </nav>
    )
}

export default Navbar
