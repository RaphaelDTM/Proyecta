const Button = ({
    children,
    variant = 'primary',
    size = 'medium',
    onClick,
    href,
    className = '',
    icon,
    ...props
}) => {
    const baseStyles = 'font-semibold rounded-lg transition-all duration-300 inline-flex items-center justify-center gap-2'

    const variants = {
        primary: 'bg-primary text-white hover:bg-opacity-90 shadow-md hover:shadow-lg transform hover:-translate-y-0.5',
        secondary: 'bg-secondary text-white hover:bg-opacity-90 shadow-md hover:shadow-lg transform hover:-translate-y-0.5',
        outline: 'border-2 border-primary text-primary hover:bg-primary hover:text-white',
    }

    const sizes = {
        small: 'px-4 py-2 text-sm',
        medium: 'px-6 py-2.5 text-base',
        large: 'px-8 py-3 text-lg',
    }

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`

    if (href) {
        return (
            <a href={href} className={classes} {...props}>
                {icon && <span>{icon}</span>}
                {children}
            </a>
        )
    }

    return (
        <button onClick={onClick} className={classes} {...props}>
            {icon && <span>{icon}</span>}
            {children}
        </button>
    )
}

export default Button
