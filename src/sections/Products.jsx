import { useState, useEffect } from 'react'
import Section from '../components/Section'
import ProductCard from '../components/ProductCard'

const API_URL = 'https://6561ee54dcd355c08324587c.mockapi.io/products'

const DEFAULT_PRODUCTS = [
    {
        "id": "1",
        "name": "Laptop Gaming ROG",
        "price": 15000000,
        "image": "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500&q=80",
        "category": "Laptop",
        "description": "Laptop gaming performa tinggi dengan RTX 3060."
    },
    {
        "id": "2",
        "name": "Mechanical Keyboard",
        "price": 850000,
        "image": "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80",
        "category": "Aksesoris",
        "description": "Keyboard mekanikal switch biru, enak buat ngetik."
    },
    {
        "id": "3",
        "name": "Mouse Wireless",
        "price": 150000,
        "image": "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=500&q=80",
        "category": "Aksesoris",
        "description": "Mouse tanpa kabel, baterai tahan 1 tahun."
    },
    {
        "id": "4",
        "name": "Headphone Sony",
        "price": 2500000,
        "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
        "category": "Audio",
        "description": "Suara jernih dengan fitur Noise Cancelling."
    },
    {
        "id": "5",
        "name": "Monitor 24 Inch",
        "price": 1800000,
        "image": "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500&q=80",
        "category": "Monitor",
        "description": "Layar IPS 75Hz cocok untuk desain dan kerja."
    },
    {
        "id": "6",
        "name": "Smartwatch",
        "price": 750000,
        "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80",
        "category": "Wearable",
        "description": "Jam pintar pengukur detak jantung dan langkah."
    }
]

export default function Products() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                setLoading(true)
                setError(null)

                const response = await fetch(API_URL)

                if (!response.ok) {
                    throw new Error(`Failed to fetch products: ${response.status}`)
                }

                const data = await response.json()

                // Use fallback if API returns empty or invalid data
                if (!data || !Array.isArray(data) || data.length === 0) {
                    console.warn('API returned empty data, using fallback')
                    setProducts(DEFAULT_PRODUCTS)
                } else {
                    setProducts(data)
                }
            } catch (err) {
                // Use fallback data when API is unavailable
                console.warn('API unavailable, using fallback data:', err.message)
                setProducts(DEFAULT_PRODUCTS)
                setError(null)
            } finally {
                setLoading(false)
            }
        }

        fetchProducts()
    }, [])

    return (
        <Section id="products" className="bg-gradient-to-b from-white to-gray-50">
            {/* Section header */}
            <div className="text-center mb-12">
                <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
                    Our Collection
                </span>
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-2 mb-4">
                    Featured Products
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                    Explore our handpicked selection of premium products, each crafted with attention to detail and quality.
                </p>
            </div>

            {/* Loading state */}
            {loading && (
                <div className="flex flex-col items-center justify-center py-20">
                    <div className="w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4" />
                    <p className="text-gray-500">Loading products...</p>
                </div>
            )}

            {/* Error state */}
            {error && !loading && (
                <div className="text-center py-20">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-4">
                        <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Failed to load products</h3>
                    <p className="text-gray-500 mb-4">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="text-primary-600 hover:text-primary-700 font-medium"
                    >
                        Try again →
                    </button>
                </div>
            )}

            {/* Empty state */}
            {!loading && !error && products.length === 0 && (
                <div className="text-center py-20">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                        </svg>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No products available</h3>
                    <p className="text-gray-500">Check back later for new arrivals!</p>
                </div>
            )}

            {/* Products grid */}
            {!loading && !error && products.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                    {products.map((product) => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            )}
        </Section>
    )
}
