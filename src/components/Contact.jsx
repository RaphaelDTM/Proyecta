import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import Section from './Section'
import Card from './Card'
import Button from './Button'

const Contact = () => {
    const form = useRef()
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = (e) => {
        e.preventDefault()
        setIsSubmitting(true)

        // IMPORTANTE: Reemplaza estos valores con los de tu cuenta de EmailJS
        // Crea una cuenta gratuita en https://www.emailjs.com/
        const SERVICE_ID = 'YOUR_SERVICE_ID'
        const TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
        const PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

        emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, form.current, PUBLIC_KEY)
            .then((result) => {
                console.log(result.text)
                alert('¡Mensaje enviado con éxito! Nos pondremos en contacto contigo pronto.')
                setFormData({ name: '', email: '', subject: '', message: '' })
            }, (error) => {
                console.log(error.text)
                alert('Hubo un error al enviar el mensaje. Por favor intenta nuevamente o contáctanos por email.')
            })
            .finally(() => {
                setIsSubmitting(false)
            })
    }

    const contactInfo = [
        {
            icon: '📧',
            title: 'Email',
            value: 'fundacionsocialproyecta@gmail.com',
            link: 'mailto:fundacionsocialproyecta@gmail.com'
        },
        {
            icon: '📍',
            title: 'Ubicación',
            value: 'Villanueva, La Guajira',
            link: '#ubicacion'
        }
    ]

    return (
        <Section
            id="contacto"
            title="Contáctanos"
            subtitle="Hablemos"
            background="light"
        >
            <div className="grid md:grid-cols-2 gap-12">
                {/* Contact Form */}
                <Card padding="large">
                    <h3 className="text-2xl font-bold text-secondary mb-6">
                        Envíanos un mensaje
                    </h3>
                    <form ref={form} onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold text-secondary mb-2">
                                Nombre completo
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                placeholder="Tu nombre"
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-semibold text-secondary mb-2">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                placeholder="tu@email.com"
                            />
                        </div>

                        <div>
                            <label htmlFor="subject" className="block text-sm font-semibold text-secondary mb-2">
                                Asunto
                            </label>
                            <input
                                type="text"
                                id="subject"
                                name="subject"
                                value={formData.subject}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                placeholder="¿En qué podemos ayudarte?"
                            />
                        </div>

                        <div>
                            <label htmlFor="message" className="block text-sm font-semibold text-secondary mb-2">
                                Mensaje
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                                className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                                placeholder="Cuéntanos más..."
                            />
                        </div>

                        <Button
                            type="submit"
                            size="large"
                            className="w-full disabled:opacity-70 disabled:cursor-not-allowed"
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? 'Enviando...' : 'Enviar mensaje'}
                        </Button>
                    </form>
                </Card>

                {/* Contact Info */}
                <div className="space-y-8">
                    <div>
                        <h3 className="text-2xl font-bold text-secondary mb-4">
                            Información de contacto
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-8">
                            Estamos aquí para escucharte. Si tienes preguntas, ideas o quieres colaborar
                            con nosotros, no dudes en contactarnos.
                        </p>
                    </div>

                    <div className="space-y-4">
                        {contactInfo.map((info, index) => (
                            <Card key={index} padding="medium" hover={false}>
                                <a
                                    href={info.link}
                                    className="flex items-start gap-4 group"
                                >
                                    <div className="text-3xl">{info.icon}</div>
                                    <div>
                                        <div className="font-semibold text-secondary group-hover:text-primary transition-colors">
                                            {info.title}
                                        </div>
                                        <div className="text-gray-600">{info.value}</div>
                                    </div>
                                </a>
                            </Card>
                        ))}
                    </div>

                    {/* Social Media */}
                    <div>
                        <h4 className="font-semibold text-secondary mb-4">Síguenos</h4>
                        <div className="flex gap-4">
                            <a
                                href="https://www.instagram.com/fundproyecta"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-12 h-12 bg-white rounded-full shadow-md flex items-center justify-center text-secondary hover:bg-primary hover:text-white transition-all duration-300 transform hover:scale-110"
                                aria-label="Instagram"
                            >
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                                </svg>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    )
}

export default Contact
