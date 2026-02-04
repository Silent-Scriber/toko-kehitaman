import { useState } from 'react'
import { useCart } from '../context/CartContext'
import { formatRupiah } from '../utils/format'

export default function CheckoutModal() {
    const { isCheckoutOpen, setIsCheckoutOpen, cartItems, getTotal, processPayment } = useCart()
    const [isProcessing, setIsProcessing] = useState(false)

    if (!isCheckoutOpen) return null

    const handlePayment = () => {
        setIsProcessing(true)
        // Simulate payment processing
        setTimeout(() => {
            setIsProcessing(false)
            processPayment()
        }, 2000)
    }

    return (
        <>
            {/* Backdrop */}
            <div
                className="fixed inset-0 bg-black/50 z-50"
                onClick={() => !isProcessing && setIsCheckoutOpen(false)}
            />

            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b">
                        <h2 className="text-2xl font-bold text-gray-900">Checkout</h2>
                        {!isProcessing && (
                            <button
                                onClick={() => setIsCheckoutOpen(false)}
                                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>
                        )}
                    </div>

                    {/* Order Summary */}
                    <div className="p-6 border-b">
                        <h3 className="font-semibold text-gray-900 mb-4">Order Summary</h3>
                        <div className="space-y-3">
                            {cartItems.map(item => (
                                <div key={item.id} className="flex justify-between items-center">
                                    <div className="flex items-center gap-3">
                                        <img src={item.image} alt={item.name} className="w-12 h-12 object-cover rounded-lg" />
                                        <div>
                                            <p className="font-medium text-gray-900">{item.name}</p>
                                            <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                        </div>
                                    </div>
                                    <span className="font-semibold">{formatRupiah(item.price * item.quantity)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between items-center mt-6 pt-4 border-t">
                            <span className="text-lg font-bold text-gray-900">Total</span>
                            <span className="text-xl font-bold text-primary-600">{formatRupiah(getTotal())}</span>
                        </div>
                    </div>

                    {/* Payment Section */}
                    <div className="p-6">
                        <h3 className="font-semibold text-gray-900 mb-4">Payment Method</h3>

                        <div className="space-y-3 mb-6">
                            <label className="flex items-center gap-3 p-4 border-2 border-primary-500 rounded-xl bg-primary-50 cursor-pointer">
                                <input type="radio" name="payment" defaultChecked className="w-4 h-4 text-primary-600" />
                                <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                </svg>
                                <span className="font-medium">Credit / Debit Card</span>
                            </label>

                            <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-gray-300 cursor-pointer">
                                <input type="radio" name="payment" className="w-4 h-4 text-primary-600" />
                                <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                                </svg>
                                <span className="font-medium">E-Wallet</span>
                            </label>

                            <label className="flex items-center gap-3 p-4 border-2 border-gray-200 rounded-xl hover:border-gray-300 cursor-pointer">
                                <input type="radio" name="payment" className="w-4 h-4 text-primary-600" />
                                <svg className="w-8 h-8 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                                <span className="font-medium">Bank Transfer</span>
                            </label>
                        </div>

                        <button
                            onClick={handlePayment}
                            disabled={isProcessing}
                            className="w-full py-4 bg-gradient-to-r from-green-500 to-green-600 text-white font-bold text-lg rounded-xl hover:from-green-600 hover:to-green-700 transition-all shadow-lg disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {isProcessing ? (
                                <>
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                    Processing...
                                </>
                            ) : (
                                <>
                                    Pay {formatRupiah(getTotal())}
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}
