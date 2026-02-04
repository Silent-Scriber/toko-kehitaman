import { useCart } from '../context/CartContext'

export default function PaymentSuccess() {
    const { isPaid, resetPayment } = useCart()

    if (!isPaid) return null

    return (
        <>
            {/* Backdrop */}
            <div className="fixed inset-0 bg-black/50 z-50" />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md text-center p-8">
                    {/* Success Icon */}
                    <div className="w-20 h-20 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                        <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                    </div>

                    <h2 className="text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h2>
                    <p className="text-gray-600 mb-6">
                        Thank you for your purchase. Your order has been confirmed and will be processed shortly.
                    </p>

                    <div className="bg-gray-50 rounded-xl p-4 mb-6">
                        <p className="text-sm text-gray-500 mb-1">Order Number</p>
                        <p className="text-lg font-bold text-gray-900">
                            #ORD-{Date.now().toString().slice(-8)}
                        </p>
                    </div>

                    <button
                        onClick={resetPayment}
                        className="w-full py-3 bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold rounded-xl hover:from-primary-600 hover:to-primary-700 transition-all shadow-lg"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        </>
    )
}
