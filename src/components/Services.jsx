import Section from './Section'
import Card from './Card'

const Services = () => {
    const services = [
        {
            icon: '🌿',
            title: 'Asesoría Socioambiental y Gestión de Trámites',
            description: 'Evaluación de viabilidad socioambiental de proyectos y gestión integral de permisos.',
            features: [
                'Evaluación de viabilidad socioambiental',
                'Gestión de permisos y licencias ambientales',
                'Respuesta a actos administrativos'
            ]
        },
        {
            icon: '📊',
            title: 'Estudios Socioeconómicos y Socioambientales',
            description: 'Desarrollo de líneas base y análisis de impactos para proyectos sostenibles.',
            features: [
                'Líneas base socioeconómicas y ambientales',
                'Identificación y análisis de impactos',
                'Estrategias de mitigación y compensación'
            ]
        },
        {
            icon: '👥',
            title: 'Mapeo de Actores y Participación Comunitaria',
            description: 'Identificación de actores clave y estrategias de relacionamiento efectivo.',
            features: [
                'Identificación y análisis de actores',
                'Relacionamiento con comunidades',
                'Fortalecimiento de capacidades'
            ]
        },
        {
            icon: '💼',
            title: 'Emprendimiento Social y Economía Sostenible',
            description: 'Impulso a emprendimientos sostenibles y economía circular en comunidades.',
            features: [
                'Emprendimientos sostenibles',
                'Economía circular y producción responsable',
                'Acceso a mercados responsables'
            ]
        },
        {
            icon: '🎓',
            title: 'Programas de Educación y Voluntariado Ambiental',
            description: 'Creación de programas de voluntariado y campañas de sensibilización ambiental.',
            features: [
                'Programas de voluntariado ambiental',
                'Campañas de sensibilización',
                'Formación en sostenibilidad'
            ]
        },
        {
            icon: '🗺️',
            title: 'Zonificación y Ordenamiento Territorial',
            description: 'Zonificación ambiental y planificación territorial para proyectos sostenibles.',
            features: [
                'Zonificación ambiental y de manejo',
                'Análisis de uso del suelo',
                'Estrategias de ordenamiento ambiental'
            ]
        },
        {
            icon: '🤝',
            title: 'Alianzas Estratégicas e Innovación Social',
            description: 'Creación de redes de cooperación y desarrollo de enfoques innovadores.',
            features: [
                'Redes con entidades públicas y privadas',
                'Movilización de recursos',
                'Enfoques innovadores de transformación'
            ]
        },
        {
            icon: '🌍',
            title: 'Medio Ambiente y Cambio Climático',
            description: 'Educación ambiental y estrategias de mitigación y adaptación al cambio climático.',
            features: [
                'Educación y conservación ambiental',
                'Mitigación y adaptación climática',
                'Participación comunitaria sostenible'
            ]
        }
    ]

    return (
        <Section
            id="servicios"
            title="Nuestros Servicios"
            subtitle="Gestión Social y Ambiental"
            background="light"
        >
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {services.map((service, index) => (
                    <Card key={index} padding="medium">
                        <div className="space-y-4">
                            <div className="text-4xl">{service.icon}</div>
                            <h3 className="text-lg font-bold text-secondary min-h-[3.5rem]">{service.title}</h3>
                            <p className="text-gray-600 leading-relaxed text-sm">{service.description}</p>
                            <ul className="space-y-2">
                                {service.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-start text-xs text-gray-600">
                                        <svg className="w-4 h-4 text-primary mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </Card>
                ))}
            </div>
        </Section>
    )
}

export default Services
