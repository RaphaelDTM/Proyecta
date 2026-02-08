import Section from './Section'
import Card from './Card'

const GOOGLE_MAPS_EMBED_URL = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15730.086300188688!2d-72.98666505!3d10.60999995!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8e875f6e6f6f6f6f%3A0x6f6f6f6f6f6f6f6f!2sVillanueva%2C%20La%20Guajira!5e0!3m2!1ses!2sco!4v1700000000000!5m2!1ses!2sco"

const Location = () => {
    return (
        <Section
            id="ubicacion"
            title="Dónde Estamos"
            subtitle="Nuestra Sede y Territorio"
            background="light"
        >
            <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Text Content */}
                <div className="space-y-6">
                    <div className="inline-block bg-primary/10 text-primary px-4 py-2 rounded-full font-semibold mb-2">
                        📍 Villanueva, La Guajira
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-secondary">
                        Impulsando el Desarrollo desde el Corazón del Caribe
                    </h3>
                    <p className="text-lg text-gray-600 leading-relaxed text-justify">
                        Nuestra sede está en <strong>Villanueva, La Guajira</strong>, desde donde articulamos nuestras
                        iniciativas para impulsar el <strong className="text-primary">desarrollo sostenible</strong> en toda la región Caribe.
                    </p>
                    <p className="text-lg text-gray-600 leading-relaxed text-justify">
                        A través del fortalecimiento comunitario, el apoyo a emprendimientos sostenibles y la protección
                        del medio ambiente, trabajamos en distintos territorios para generar un impacto positivo y
                        replicable, contribuyendo a la <strong className="text-secondary">transformación social y ambiental</strong> de la región.
                    </p>

                    <div className="py-6">
                        <div className="flex items-center gap-4 text-gray-700">
                            <div className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-2xl">
                                🌴
                            </div>
                            <div>
                                <h4 className="font-bold">Región Caribe</h4>
                                <p className="text-sm">Cobertura e Impacto Regional</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Map Card */}
                <Card padding="none" className="overflow-hidden h-full min-h-[400px] shadow-2xl border-4 border-white">
                    <iframe
                        src={GOOGLE_MAPS_EMBED_URL}
                        width="100%"
                        height="100%"
                        style={{ border: 0, minHeight: '400px' }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Ubicación de Proyecta Fundación Social en Villanueva, La Guajira"
                    />
                </Card>
            </div>
        </Section>
    )
}

export default Location
