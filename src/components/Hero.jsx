import React from 'react';
import { Flame, ArrowRight, Clock, ShieldCheck, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/menuData';

export default function Hero() {
  return (
    <section id="inicio" className="relative pt-28 pb-20 lg:pt-36 lg:pb-28 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-ember-600/20 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-[130px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-ember-500/10 border border-ember-500/30 text-ember-400 text-xs sm:text-sm font-semibold">
              <Flame className="w-4 h-4 fill-ember-500" />
              <span>100% Artesanal • Assado na Brasa de Verdade</span>
            </div>

            <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold uppercase tracking-tight leading-[1.05] text-white">
              O verdadeiro sabor do <span className="text-gradient">fogo e da carne</span> suculenta.
            </h1>

            <p className="text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">
              Blends frescos moídos todos os dias, pão brioche selado na manteiga e molhos criados na nossa cozinha. Monte seu pedido pelo cardápio online e finalize direto com a gente no WhatsApp!
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#cardapio"
                className="inline-flex items-center gap-2 bg-ember-500 hover:bg-ember-600 text-white font-bold px-7 py-4 rounded-xl shadow-xl shadow-ember-500/25 transition-all hover:-translate-y-0.5"
              >
                <span>Ver Cardápio &amp; Pedir</span>
                <ArrowRight className="w-5 h-5" />
              </a>

              <a
                href="#historia"
                className="inline-flex items-center gap-2 bg-charcoal-800 hover:bg-stone-800 text-stone-200 font-semibold px-6 py-4 rounded-xl border border-stone-700 transition-colors"
              >
                <span>Conhecer a Casa</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-stone-800/90">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-stone-800/80 text-ember-400">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-stone-400">Preparo médio</p>
                  <p className="text-sm font-semibold text-white">{STORE_INFO.prepTime}</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-stone-800/80 text-emerald-400">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-stone-400">Sem taxas de app</p>
                  <p className="text-sm font-semibold text-white">Direto no WhatsApp</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-stone-800/80 text-amber-400">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-stone-400">Pagamento flexível</p>
                  <p className="text-sm font-semibold text-white">Pix, Cartão ou Dinheiro</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-stone-800 shadow-2xl shadow-black/70 group">
              <img
                src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85"
                alt="Hambúrguer artesanal suculento Brasa & Fogo"
                className="w-full h-[420px] sm:h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-transparent" />

              <div className="absolute bottom-5 left-5 right-5 bg-charcoal-900/90 backdrop-blur-md border border-stone-700/80 p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-ember-400">
                    Carro-Chefe da Casa
                  </span>
                  <h3 className="font-display text-lg font-bold text-white">
                    Brasa Clássico 180g
                  </h3>
                  <p className="text-xs text-stone-400">Cheddar inglês + cebola caramelizada</p>
                </div>
                <div className="text-right">
                  <span className="block text-xs text-stone-400">A partir de</span>
                  <span className="font-display text-2xl font-bold text-amber-400">R$ 34,90</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
