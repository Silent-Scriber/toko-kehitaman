import { CartProvider } from './context/CartContext'
import Hero from './sections/Hero'
import Products from './sections/Products'
import ValueSection from './sections/ValueSection'
import FinalCTA from './sections/FinalCTA'
import Footer from './sections/Footer'
import CartButton from './components/CartButton'
import CartSidebar from './components/CartSidebar'
import CheckoutModal from './components/CheckoutModal'
import PaymentSuccess from './components/PaymentSuccess'

export default function App() {
    return (
        <CartProvider>
            <div className="min-h-screen">
                <CartButton />
                <CartSidebar />
                <CheckoutModal />
                <PaymentSuccess />
                <Hero />
                <Products />
                <ValueSection />
                <FinalCTA />
                <Footer />
            </div>
        </CartProvider>
    )
}
