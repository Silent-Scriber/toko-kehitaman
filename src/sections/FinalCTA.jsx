import Section from '../components/Section'
import Button from '../components/Button'

export default function FinalCTA() {
    return (
        <Section className="bg-gradient-to-br from-primary-600 via-primary-700 to-accent-700 text-white relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent-500/20 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10 text-center max-w-3xl mx-auto">
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
                    Ready to Elevate Your Experience?
                </h2>
                <p className="text-lg sm:text-xl text-white/80 mb-10 leading-relaxed">
                    Join thousands of satisfied customers who have discovered the perfect blend of quality and style.
                    Start exploring our collection today.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Button
                        variant="secondary"
                        scrollTo="products"
                        className="bg-white text-primary-700 border-white hover:bg-gray-100 px-8 py-4 text-lg"
                    >
                        Shop Now
                        <svg className="inline-block ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Button>
                    <Button
                        variant="secondary"
                        className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg"
                    >
                        Contact Us
                    </Button>
                </div>

                <p className="mt-8 text-sm text-white/60">
                    ✓ Free shipping on orders over $50 &nbsp;&nbsp; ✓ 30-day returns &nbsp;&nbsp; ✓ Secure checkout
                </p>
            </div>
        </Section>
    )
}
