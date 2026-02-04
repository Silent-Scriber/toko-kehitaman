import { useCart } from '../context/CartContext'
import { formatRupiah } from '../utils/format'

export default function ProductCard({ product }) {
    const { name, price, description, desc, image } = product
    const productDescription = description || desc
    const { addToCart } = useCart()

    return (
        <article className="glass-card rounded-2xl overflow-hidden group hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
            <div className="relative overflow-hidden aspect-square bg-gradient-to-br from-gray-100 to-gray-200">
                <img
                    src={image}
                    alt={name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
                    {name}
                </h3>

                {productDescription && (
                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {productDescription}
                    </p>
                )}

                <div className="flex items-center justify-between mt-4">
                    <span className="text-lg font-bold text-primary-600">
                        {formatRupiah(price)}
                    </span>

                    <button
                        onClick={() => addToCart(product)}
                        className="px-4 py-2 text-sm bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5"
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </article>
    )
}
