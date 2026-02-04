import Section from '../components/Section'

const benefits = [
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        title: 'Premium Quality',
        description: 'Every product undergoes rigorous quality testing to ensure excellence and durability.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
        ),
        title: 'Fast Delivery',
        description: 'Get your orders delivered within 2-3 business days with our express shipping.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
        ),
        title: 'Customer First',
        description: '24/7 customer support and hassle-free returns within 30 days of purchase.',
    },
    {
        icon: (
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
        ),
        title: 'Best Prices',
        description: 'Competitive pricing with regular discounts and exclusive member deals.',
    },
]

export default function ValueSection() {
    return (
        <Section className="bg-gray-900 text-white" dark>
            <div className="text-center mb-12">
                <span className="text-primary-400 font-semibold text-sm uppercase tracking-wider">
                    Why Choose Us
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mt-2 mb-4">
                    Built on Trust & Quality
                </h2>
                <p className="text-gray-400 max-w-2xl mx-auto">
                    We're committed to providing the best shopping experience with products that exceed expectations.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {benefits.map((benefit, index) => (
                    <div
                        key={index}
                        className="group p-6 rounded-2xl bg-gray-800/50 border border-gray-700/50 hover:bg-gray-800 hover:border-primary-500/30 transition-all duration-300"
                    >
                        <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white mb-5 group-hover:scale-110 transition-transform duration-300">
                            {benefit.icon}
                        </div>
                        <h3 className="text-xl font-bold mb-2">{benefit.title}</h3>
                        <p className="text-gray-400 leading-relaxed">{benefit.description}</p>
                    </div>
                ))}
            </div>
        </Section>
    )
}
