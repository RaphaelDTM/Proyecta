import Section from './Section'
import Card from './Card'

const Impact = () => {
    const reasons = [
        {
            icon: '🌿',
            title: 'Experiencia Regional',
            description: 'Experiencia en el contexto ambiental y social de la región Caribe.'
        },
        {
            icon: '🎯',
            title: 'Soluciones a la Medida',
            description: 'Encontramos soluciones a la medida de tus retos.'
        },
        {
            icon: '�',
            title: 'Enfoque Integral',
            description: 'Enfoque integral en la gestión ambiental y comunitaria.'
        },
        {
            icon: '🤝',
            title: 'Compromiso RSE',
            description: 'Compromiso con el desarrollo sostenible y la responsabilidad social.'
        },
        {
            icon: '🚀',
            title: 'Redes y Alianzas',
            description: 'Fortalecemos alianzas, construyendo redes y generando iniciativas.'
        },
        {
            icon: '👣',
            title: 'Acompañamiento Total',
            description: 'Acompañamos cada etapa de tus proyectos.'
        }
    ]

    return (
        <Section
            id="impacto"
            title="¿Por Qué Elegirnos?"
            subtitle="Nuestro Valor Diferencial"
            background="white"
        >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {reasons.map((reason, index) => (
                    <Card key={index} padding="medium" className="hover:scale-105 transition-transform duration-300">
                        <div className="flex flex-col items-center text-center space-y-4">
                            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center text-3xl mb-2">
                                {reason.icon}
                            </div>
                            <h3 className="text-xl font-bold text-secondary">
                                {reason.title}
                            </h3>
                            <p className="text-gray-600 leading-relaxed">
                                {reason.description}
                            </p>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Bottom CTA or Summary (Optional but nice for layout) */}
            <div className="mt-16 text-center">
                <div className="inline-block p-1 rounded-full bg-gradient-to-r from-primary to-secondary">
                    <div className="bg-white rounded-full px-8 py-4">
                        <p className="text-lg font-medium text-gray-700">
                            Transformamos retos en <span className="text-primary font-bold">oportunidades sostenibles</span>
                        </p>
                    </div>
                </div>
            </div>
        </Section>
    )
}

export default Impact
