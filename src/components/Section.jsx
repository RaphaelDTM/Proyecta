const Section = ({
    children,
    id,
    title,
    subtitle,
    background = 'light',
    className = '',
    ...props
}) => {
    const backgrounds = {
        light: 'bg-background',
        white: 'bg-white',
        dark: 'bg-secondary text-white',
    }

    const classes = `py-16 md:py-24 ${backgrounds[background]} ${className}`

    return (
        <section id={id} className={classes} {...props}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {(title || subtitle) && (
                    <div className="text-center mb-12 md:mb-16">
                        {subtitle && (
                            <p className="text-primary font-semibold text-sm md:text-base uppercase tracking-wide mb-2">
                                {subtitle}
                            </p>
                        )}
                        {title && (
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-secondary">
                                {title}
                            </h2>
                        )}
                    </div>
                )}
                {children}
            </div>
        </section>
    )
}

export default Section
