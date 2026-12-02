import React, { useState } from 'react';
import { ShoppingBag, Menu, X, Flame } from 'lucide-react';
import Logo from './Logo';

export default function Navbar({ cartCount, onOpenCart }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Início', href: '#inicio' },
    { label: 'Cardápio', href: '#cardapio' },
    { label: 'Nossa História', href: '#historia' },
    { label: 'Ambiente', href: '#ambiente' },
    { label: 'Localização', href: '#contato' },
  ];

  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-charcoal-900/90 backdrop-blur-md border-b border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <a href="#inicio" className="focus:outline-none">
          <Logo className="w-12 h-12" />
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-stone-300 hover:text-ember-400 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            onClick={onOpenCart}
            className="relative inline-flex items-center gap-2 bg-ember-500 hover:bg-ember-600 active:scale-95 text-white font-semibold px-4 py-2.5 rounded-full shadow-lg shadow-ember-500/25 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-5 h-5" />
            <span className="hidden sm:inline text-sm">Meu Pedido</span>
            {cartCount > 0 && (
              <span className="bg-charcoal-900 text-amber-400 text-xs font-bold px-2 py-0.5 rounded-full border border-amber-400/30">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg text-stone-300 hover:bg-stone-800"
            aria-label="Abrir menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-charcoal-800 border-b border-stone-800 px-4 pt-3 pb-5 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-base font-medium text-stone-200 hover:bg-stone-700/60 hover:text-ember-400"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-2 px-3 flex items-center gap-2 text-xs text-amber-400">
            <Flame className="w-4 h-4" />
            <span>Pedido rápido direto no WhatsApp!</span>
          </div>
        </div>
      )}
    </header>
  );
}
