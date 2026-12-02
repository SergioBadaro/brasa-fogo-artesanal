import React from 'react';
import { Flame, Instagram, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import { STORE_INFO, WHATSAPP_NUMBER } from '../data/menuData';

export default function Footer() {
  return (
    <footer className="bg-black border-t border-stone-800/90 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex flex-col items-center md:items-start gap-3">
          <Logo className="w-11 h-11" />
          <p className="text-xs text-stone-400 max-w-sm text-center md:text-left">
            {STORE_INFO.tagline}
          </p>
        </div>

        <div className="flex items-center gap-4">
          <a
            href={`https://wa.me/${WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-stone-200 px-4 py-2.5 rounded-xl border border-stone-800 text-xs font-semibold transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>WhatsApp</span>
          </a>
          <a
            href="#inicio"
            className="inline-flex items-center gap-2 bg-stone-900 hover:bg-stone-800 text-stone-200 px-4 py-2.5 rounded-xl border border-stone-800 text-xs font-semibold transition-colors"
          >
            <Instagram className="w-4 h-4 text-ember-400" />
            <span>@brasaefogoburger</span>
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-stone-900 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-2">
        <p>© {new Date().getFullYear()} {STORE_INFO.name}. Todos os direitos reservados.</p>
        <p className="inline-flex items-center gap-1">
          Feito na brasa <Flame className="w-3.5 h-3.5 text-ember-500" /> para apaixonados por hambúrguer.
        </p>
      </div>
    </footer>
  );
}
