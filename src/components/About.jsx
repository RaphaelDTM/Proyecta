import Section from './Section'
import Card from './Card'

const About = () => {
    return (
        <>
            {/* Hero About Section */}
            <Section
                id="nosotros"
                title="Quiénes Somos"
                subtitle="Transformando Comunidades, Construyendo Futuro"
                background="white"
            >
                {/* Vision and Mission Cards */}
                <div className="grid lg:grid-cols-2 gap-8 mb-16">
                    {/* Vision Card */}
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 p-8 border-2 border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="text-6xl">🎯</div>
                                <h3 className="text-3xl font-bold text-secondary">Visión 2030</h3>
                            </div>
                            <p className="text-gray-700 leading-relaxed text-lg">
                                Para el año 2030, la <strong className="text-primary">FUNDACIÓN SOCIAL PROYECTA</strong> será un
                                <strong className="text-secondary"> referente regional en la transformación social y sostenible</strong> de
                                comunidades vulnerables. A través de un enfoque de desarrollo territorial, alianzas estratégicas e innovación
                                social, habremos consolidado modelos replicables que impulsen el bienestar, el emprendimiento sostenible y
                                la conservación ambiental, logrando impactos positivos y duraderos en la sociedad y el medio ambiente.
                            </p>
                        </div>
                    </div>

                    {/* Mission Card */}
                    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-secondary/10 to-secondary/5 p-8 border-2 border-secondary/20 hover:border-secondary/40 transition-all duration-300 hover:shadow-xl">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/10 rounded-full -mr-16 -mt-16"></div>
                        <div className="relative z-10">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="text-6xl">💡</div>
                                <h3 className="text-3xl font-bold text-secondary">Misión</h3>
                            </div>
                            <p className="text-gray-700 leading-relaxed text-lg">
                                Contribuir al <strong className="text-primary">desarrollo comunitario sostenible</strong> mediante
                                iniciativas innovadoras en medio ambiente, bienestar social y emprendimiento, fomentando la
                                <strong className="text-secondary"> participación de la ciudadanía</strong> y generando oportunidades
                                concretas que mejoren su calidad de vida y fortalezcan su resiliencia.
                            </p>
                        </div>
                    </div>
                </div>

                {/* Strategic Approach */}
                <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-primary/5 to-secondary/5 rounded-2xl p-8 border border-primary/10">
                    <h3 className="text-2xl font-bold text-secondary mb-4">Nuestro Enfoque Estratégico</h3>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        En la Fundación Social Proyecta estructuramos nuestra estrategia organizacional con un enfoque de
                        <strong className="text-primary"> desarrollo comunitario sostenible</strong>, basado en la
                        <strong className="text-secondary"> innovación, la participación ciudadana</strong> y la generación de oportunidades
                        para la transformación social de la región Caribe.
                    </p>
                </div>
            </Section>

            {/* SDGs Section */}
            <Section
                id="ods"
                title="Nuestro Aporte a la Agenda Global 2030"
                subtitle="Objetivos de Desarrollo Sostenible"
                background="light"
            >
                {/* Introduction */}
                <div className="max-w-3xl mx-auto text-center mb-12">
                    <p className="text-lg text-gray-600 leading-relaxed">
                        Alineamos nuestras <strong className="text-primary">4 líneas de acción estratégicas</strong> con los
                        Objetivos de Desarrollo Sostenible de las Naciones Unidas, contribuyendo activamente a la construcción
                        de un futuro más justo y sostenible.
                    </p>
                </div>

                {/* ODS Wheel Image */}
                <div className="flex flex-col items-center mb-12">
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20 blur-3xl opacity-30 rounded-full"></div>
                        <img
                            src="/quienes-somos.svg"
                            alt="Objetivos de Desarrollo Sostenible - PROYECTA"
                            className="relative w-full max-w-3xl mx-auto drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                        />
                    </div>
                </div>

                {/* Strategic Lines Grid */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <Card padding="medium">
                        <div className="text-center space-y-3">
                            <div className="text-4xl">🏘️</div>
                            <h4 className="font-bold text-secondary text-sm">Desarrollo Territorial</h4>
                            <p className="text-xs text-gray-600">Comunitario y Bienestar Social</p>
                        </div>
                    </Card>
                    <Card padding="medium">
                        <div className="text-center space-y-3">
                            <div className="text-4xl">💼</div>
                            <h4 className="font-bold text-secondary text-sm">Emprendimiento Social</h4>
                            <p className="text-xs text-gray-600">y Economía Sostenible</p>
                        </div>
                    </Card>
                    <Card padding="medium">
                        <div className="text-center space-y-3">
                            <div className="text-4xl">🌍</div>
                            <h4 className="font-bold text-secondary text-sm">Medio Ambiente</h4>
                            <p className="text-xs text-gray-600">y Cambio Climático</p>
                        </div>
                    </Card>
                    <Card padding="medium">
                        <div className="text-center space-y-3">
                            <div className="text-4xl">🤝</div>
                            <h4 className="font-bold text-secondary text-sm">Alianzas Estratégicas</h4>
                            <p className="text-xs text-gray-600">e Innovación Social</p>
                        </div>
                    </Card>
                </div>

                {/* Impact Message */}
                <div className="relative overflow-hidden bg-gradient-to-r from-primary to-secondary rounded-3xl p-10 md:p-14 text-white shadow-2xl">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                    <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>

                    <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
                        <svg className="w-20 h-20 mx-auto mb-6 opacity-90" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                        <h3 className="text-3xl md:text-4xl font-bold mb-4">Impacto Regional Sostenible</h3>
                        <p className="text-xl md:text-2xl leading-relaxed font-light">
                            Proyecta contribuye activamente a los ODS, impulsando un <strong>desarrollo territorial sostenible
                                en la región Caribe</strong>. Nuestro enfoque integral fortalece la economía local, mejora la calidad
                            de vida y protege el medio ambiente, alineándose con la visión global de un mundo más justo y
                            sostenible para 2030.
                        </p>
                    </div>
                </div>
            </Section>
        </>
    )
}

export default About
