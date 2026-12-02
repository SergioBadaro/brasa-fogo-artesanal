import React, { useState } from 'react';
import { ShoppingBag } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import StoryAndAmbiance from './components/StoryAndAmbiance';
import CartDrawer from './components/CartDrawer';
import Footer from './components/Footer';

export default function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id, newQty) => {
    if (newQty <= 0) {
      handleRemoveItem(id);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: newQty } : item))
    );
  };

  const handleRemoveItem = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalValue = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-charcoal-900 text-stone-100">
      <Navbar cartCount={totalItems} onOpenCart={() => setIsCartOpen(true)} />

      <main className="flex-1">
        <Hero />
        <MenuSection cart={cart} onAddToCart={handleAddToCart} />
        <StoryAndAmbiance />
      </main>

      <Footer />

      {totalItems > 0 && !isCartOpen && (
        <div className="fixed bottom-4 inset-x-4 sm:left-auto sm:right-6 sm:w-96 z-30">
          <button
            onClick={() => setIsCartOpen(true)}
            className="w-full bg-ember-500 hover:bg-ember-600 text-white p-4 rounded-2xl shadow-2xl shadow-ember-500/40 flex items-center justify-between transition-all cursor-pointer border border-amber-300/30"
          >
            <div className="flex items-center gap-3">
              <div className="bg-charcoal-900/40 p-2 rounded-xl">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div className="text-left">
                <span className="block text-xs font-medium text-amber-100">
                  {totalItems} {totalItems === 1 ? 'item selecionado' : 'itens selecionados'}
                </span>
                <span className="block text-sm font-bold">Finalizar no WhatsApp</span>
              </div>
            </div>
            <span className="font-display text-xl font-bold">
              R$ {totalValue.toFixed(2).replace('.', ',')}
            </span>
          </button>
        </div>
      )}

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
