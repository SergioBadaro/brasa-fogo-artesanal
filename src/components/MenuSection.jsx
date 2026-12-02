import React, { useState } from 'react';
import { Plus, Check, Search, Flame, Sparkles } from 'lucide-react';
import { MENU_ITEMS } from '../data/menuData';

const CATEGORIES = [
  { id: 'all', label: 'Todos os Itens' },
  { id: 'burgers', label: 'Hambúrgueres Artesanais' },
  { id: 'combos', label: 'Combos Especiais' },
  { id: 'sides', label: 'Porções & Fritas' },
  { id: 'drinks', label: 'Bebidas & Milkshakes' },
];

export default function MenuSection({ cart, onAddToCart }) {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [justAddedId, setJustAddedId] = useState(null);

  const filteredItems = MENU_ITEMS.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleAdd = (item) => {
    onAddToCart(item);
    setJustAddedId(item.id);
    setTimeout(() => setJustAddedId(null), 900);
  };

  const getItemQuantityInCart = (id) => {
    const found = cart.find((c) => c.id === id);
    return found ? found.quantity : 0;
  };

  return (
    <section id="cardapio" className="py-20 bg-charcoal-800/50 border-y border-stone-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 text-ember-400 font-semibold text-sm uppercase tracking-wider">
            <Flame className="w-4 h-4" /> Cardápio Interativo
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white">
            Escolha seus <span className="text-gradient">Favoritos</span>
          </h2>
          <p className="text-stone-400 text-sm sm:text-base">
            Adicione lanches, combos e bebidas à sua sacola. Ao finalizar, enviaremos seu pedido montado direto para o WhatsApp da loja!
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`whitespace-nowrap px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-ember-500 text-white shadow-lg shadow-ember-500/25'
                    : 'bg-charcoal-900 text-stone-300 hover:bg-stone-800 border border-stone-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar bacon, gorgonzola, combo..."
              className="w-full bg-charcoal-900 border border-stone-800 focus:border-ember-500 rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-stone-500 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-charcoal-900/60 rounded-2xl border border-stone-800">
            <p className="text-stone-400 text-lg">Nenhum item encontrado com "{searchTerm}".</p>
            <button
              onClick={() => {
                setSearchTerm('');
                setActiveCategory('all');
              }}
              className="mt-4 text-ember-400 hover:underline text-sm font-semibold"
            >
              Limpar filtros e mostrar tudo
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredItems.map((item) => {
              const qtyInCart = getItemQuantityInCart(item.id);
              const isAdded = justAddedId === item.id;

              return (
                <article
                  key={item.id}
                  className="bg-charcoal-900 rounded-2xl border border-stone-800/90 overflow-hidden flex flex-col hover:border-ember-500/50 transition-all duration-300 shadow-lg hover:shadow-ember-500/10 group"
                >
                  <div className="relative h-56 overflow-hidden bg-stone-800">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-transparent to-black/20" />

                    {item.badge && (
                      <span className="absolute top-3 left-3 inline-flex items-center gap-1 bg-charcoal-900/90 backdrop-blur-md border border-ember-500/40 text-amber-300 text-xs font-bold px-3 py-1 rounded-full">
                        <Sparkles className="w-3 h-3 text-ember-400" />
                        {item.badge}
                      </span>
                    )}

                    <span className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-sm text-stone-200 text-xs font-medium px-2.5 py-1 rounded-md border border-stone-700">
                      {item.weight}
                    </span>
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-xl font-bold text-white group-hover:text-ember-400 transition-colors">
                          {item.name}
                        </h3>
                      </div>

                      <p className="text-stone-400 text-sm leading-relaxed">
                        {item.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-[11px] font-medium bg-stone-800/90 text-stone-300 px-2.5 py-0.5 rounded-md border border-stone-700/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-stone-800 flex items-center justify-between gap-3">
                      <div>
                        <span className="text-xs text-stone-400 block">Valor</span>
                        <span className="font-display text-2xl font-bold text-white">
                          R$ {item.price.toFixed(2).replace('.', ',')}
                        </span>
                      </div>

                      <button
                        onClick={() => handleAdd(item)}
                        className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all cursor-pointer ${
                          isAdded
                            ? 'bg-emerald-600 text-white'
                            : 'bg-ember-500 hover:bg-ember-600 active:scale-95 text-white shadow-md shadow-ember-500/20'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-4 h-4" />
                            <span>Adicionado!</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-4 h-4" />
                            <span>
                              Adicionar {qtyInCart > 0 ? `(${qtyInCart})` : ''}
                            </span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
