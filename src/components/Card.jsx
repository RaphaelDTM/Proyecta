const Card = ({
    children,
    className = '',
    hover = true,
    padding = 'large',
    ...props
}) => {
    const baseStyles = 'bg-white rounded-xl shadow-md transition-all duration-300'
    const hoverStyles = hover ? 'hover:shadow-xl hover:-translate-y-1' : ''

    const paddings = {
        small: 'p-4',
        medium: 'p-6',
        large: 'p-8',
    }

    const classes = `${baseStyles} ${hoverStyles} ${paddings[padding]} ${className}`

    return (
        <div className={classes} {...props}>
            {children}
        </div>
    )
}

export default Card
