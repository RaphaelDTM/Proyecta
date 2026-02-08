import Button from './Button'



const Hero = () => {
    return (
        <section id="inicio" className="relative bg-gradient-to-br from-primary/10 via-white to-background min-h-screen flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    {/* Content */}
                    <div className="space-y-6">
                        <div className="inline-block">
                            <span className="bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-semibold">
                                Impacto Social Sostenible
                            </span>
                        </div>

                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-secondary leading-tight">
                            Transformando vidas a través de la{' '}
                            <span className="text-primary">innovación social</span>
                        </h1>

                        <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
                            En PROYECTA Fundación Social trabajamos para crear un impacto positivo y duradero
                            en las comunidades más vulnerables, promoviendo el desarrollo sostenible y la equidad.
                        </p>

                        <div className="flex flex-wrap gap-4 pt-4">
                            <Button href="#contacto" size="large">
                                Contáctanos
                            </Button>
                            <Button href="#nosotros" variant="outline" size="large">
                                Conoce más
                            </Button>
                        </div>

                        {/* Stats */}
                        {/* Donation Button */}
                        <div className="pt-8 border-t border-gray-200">
                            <p className="text-gray-600 mb-4 font-medium">¿Quieres ser parte del cambio?</p>
                            <Button href="#" size="large" className="w-full sm:w-auto shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
                                ❤️ Hacer una Donación
                            </Button>
                        </div>
                    </div>

                    {/* Image/Illustration */}
                    <div className="relative">
                        <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl transform rotate-3 hover:rotate-6 transition-transform duration-500">
                            <img
                                src="/img/heroimg.jpeg"
                                alt="Impacto Social en la Región Caribe"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        {/* Floating elements */}
                        <div className="absolute -top-4 -right-4 w-24 h-24 bg-secondary rounded-full opacity-10 animate-pulse"></div>
                        <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-primary rounded-full opacity-10 animate-pulse delay-75"></div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                <svg className="w-6 h-6 text-primary" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
            </div>
        </section>
    )
}

export default Hero
