import logoImg from '../../img/Logo.png'

const FOOTER_LINKS = {
    'Organización': [
        { name: 'Sobre Nosotros', href: '#nosotros' },
        { name: 'Nuestro Equipo', href: '#' },
        { name: 'Transparencia', href: '#' },
        { name: 'Informes Anuales', href: '#' }
    ],
    'Servicios': [
        { name: 'Educación', href: '#servicios' },
        { name: 'Emprendimiento', href: '#servicios' },
        { name: 'Sostenibilidad', href: '#servicios' },
        { name: 'Salud Comunitaria', href: '#servicios' }
    ],
    'Participa': [
        { name: 'Voluntariado', href: '#' },
        { name: 'Donaciones', href: '#' },
        { name: 'Alianzas', href: '#' },
        { name: 'Eventos', href: '#' }
    ]
}

const SOCIAL_LINKS = [
    {
        name: 'Instagram',
        url: 'https://www.instagram.com/fundproyecta',
        icon: 'M7.8,2H16.2C19.4,2 22,4.6 22,7.8V16.2A5.8,5.8 0 0,1 16.2,22H7.8C4.6,22 2,19.4 2,16.2V7.8A5.8,5.8 0 0,1 7.8,2M7.6,4A3.6,3.6 0 0,0 4,7.6V16.4C4,18.39 5.61,20 7.6,20H16.4A3.6,3.6 0 0,0 20,16.4V7.6C20,5.61 18.39,4 16.4,4H7.6M12,7A5,5 0 0,1 17,12A5,5 0 0,1 12,17A5,5 0 0,1 7,12A5,5 0 0,1 12,7M12,9A3,3 0 0,0 9,12A3,3 0 0,0 12,15A3,3 0 0,0 15,12A3,3 0 0,0 12,9M18,5A1,1 0 0,1 19,6A1,1 0 0,1 18,7A1,1 0 0,1 17,6A1,1 0 0,1 18,5Z'
    }
]

const LEGAL_LINKS = [
    { name: 'Política de Privacidad', href: '#' },
    { name: 'Términos de Uso', href: '#' },
    { name: 'Cookies', href: '#' }
]

const Footer = () => {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-secondary text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
                {/* Main Footer Content */}
                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
                    {/* Brand Column */}
                    <div className="lg:col-span-2">
                        <div className="mb-4">
                            <div className="flex items-center gap-3">
                                <img
                                    src={logoImg}
                                    alt="Proyecta Fundación Social Logo"
                                    className="h-12 w-auto brightness-0 invert"
                                />
                                <span className="text-2xl font-bold">
                                    <span className="text-primary">PROYECTA</span>
                                    <span className="text-white"> Fundación Social</span>
                                </span>
                            </div>
                        </div>
                        <p className="text-gray-300 leading-relaxed mb-6">
                            Transformando vidas a través de la innovación social.
                            Trabajamos por un futuro más justo y sostenible para todos.
                        </p>
                        <div className="flex gap-4">
                            {SOCIAL_LINKS.map((social) => (
                                <a
                                    key={social.name}
                                    href={social.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-all duration-300 transform hover:scale-110"
                                    aria-label={social.name}
                                >
                                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d={social.icon} />
                                    </svg>
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    {Object.entries(FOOTER_LINKS).map(([category, links]) => (
                        <div key={category}>
                            <h3 className="font-bold text-lg mb-4">{category}</h3>
                            <ul className="space-y-2">
                                {links.map((link) => (
                                    <li key={link.name}>
                                        <a
                                            href={link.href}
                                            className="text-gray-300 hover:text-primary transition-colors duration-300"
                                        >
                                            {link.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-gray-300 text-sm">
                            © {currentYear} PROYECTA Fundación Social. Todos los derechos reservados.
                        </div>
                        <div className="flex gap-6 text-sm">
                            {LEGAL_LINKS.map((link) => (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    className="text-gray-300 hover:text-primary transition-colors"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
