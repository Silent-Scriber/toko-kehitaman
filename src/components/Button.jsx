export default function Button({
    children,
    variant = 'primary',
    onClick,
    scrollTo,
    className = ''
}) {
    const handleClick = (e) => {
        if (scrollTo) {
            e.preventDefault()
            const element = document.getElementById(scrollTo)
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' })
            }
        }
        if (onClick) {
            onClick(e)
        }
    }

    const baseStyles = 'px-6 py-3 rounded-xl font-semibold text-base transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2'

    const variants = {
        primary: 'bg-gradient-to-r from-primary-500 to-primary-600 text-white hover:from-primary-600 hover:to-primary-700 focus:ring-primary-500 shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5',
        secondary: 'bg-white text-primary-600 border-2 border-primary-200 hover:border-primary-400 hover:bg-primary-50 focus:ring-primary-500',
        accent: 'bg-gradient-to-r from-accent-500 to-accent-600 text-white hover:from-accent-600 hover:to-accent-700 focus:ring-accent-500 shadow-lg shadow-accent-500/25 hover:shadow-xl hover:shadow-accent-500/30 hover:-translate-y-0.5',
    }

    return (
        <button
            className={`${baseStyles} ${variants[variant]} ${className}`}
            onClick={handleClick}
        >
            {children}
        </button>
    )
}
