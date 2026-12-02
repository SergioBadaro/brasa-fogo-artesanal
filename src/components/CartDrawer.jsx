import React, { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  MessageCircle,
  MapPin,
  Store,
  User,
  FileText,
  CreditCard,
} from 'lucide-react';
import { WHATSAPP_NUMBER, STORE_INFO } from '../data/menuData';

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}) {
  const [customerName, setCustomerName] = useState('');
  const [deliveryType, setDeliveryType] = useState('delivery');
  const [address, setAddress] = useState('');
  const [paymentPreference, setPaymentPreference] = useState('Combinar no WhatsApp');
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  const handleSendWhatsApp = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const itemsLines = cart
      .map(
        (item) =>
          `• *${item.quantity}x ${item.name}* — R$ ${(item.price * item.quantity)
            .toFixed(2)
            .replace('.', ',')}`
      )
      .join('\n');

    const deliveryInfo =
      deliveryType === 'delivery'
        ? `🛵 *Entrega:* ${address.trim() || 'Informar endereço no chat'}`
        : `🏪 *Retirada no Balcão*`;

    const message = [
      `🔥 *NOVO PEDIDO — ${STORE_INFO.name.toUpperCase()}* 🔥`,
      ``,
      `👤 *Cliente:* ${customerName.trim() || 'Não informado'}`,
      deliveryInfo,
      ``,
      `🍔 *ITENS SELECIONADOS:*`,
      itemsLines,
      ``,
      `💰 *Subtotal dos itens:* R$ ${subtotal.toFixed(2).replace('.', ',')}`,
      `💳 *Pagamento pretendido:* ${paymentPreference} _(combinar detalhes/taxa de entrega com o atendente)_`,
      notes.trim() ? `📝 *Observações:* ${notes.trim()}` : null,
      ``,
      `Olá! Gostaria de confirmar meu pedido e combinar a forma de pagamento.`,
    ]
      .filter(Boolean)
      .join('\n');

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity"
      />

      <div className="relative z-10 w-full max-w-md bg-charcoal-900 border-l border-stone-800 h-full flex flex-col shadow-2xl">
        <div className="p-5 border-b border-stone-800 flex items-center justify-between bg-charcoal-800/70">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-ember-500" />
            <h2 className="font-display text-xl font-bold uppercase text-white">
              Seu Pedido
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
            aria-label="Fechar sacola"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-16 space-y-4">
              <div className="w-16 h-16 rounded-full bg-stone-800/80 flex items-center justify-center mx-auto text-stone-500">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="font-display text-xl font-bold text-white">
                Sua sacola está vazia
              </h3>
              <p className="text-sm text-stone-400 max-w-xs mx-auto">
                Escolha seus hambúrgueres artesanais, combos e bebidas no cardápio para montar seu pedido.
              </p>
              <button
                onClick={onClose}
                className="bg-ember-500 hover:bg-ember-600 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors cursor-pointer"
              >
                Explorar Cardápio
              </button>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-stone-400">
                    Itens ({cart.reduce((sum, i) => sum + i.quantity, 0)})
                  </span>
                  <button
                    onClick={onClearCart}
                    className="text-xs text-rose-400 hover:underline cursor-pointer"
                  >
                    Limpar tudo
                  </button>
                </div>

                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="bg-charcoal-800/80 border border-stone-800 rounded-xl p-3 flex items-center gap-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-white truncate">{item.name}</h4>
                      <p className="text-xs text-amber-400 font-semibold mt-0.5">
                        R$ {(item.price * item.quantity).toFixed(2).replace('.', ',')}
                      </p>

                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                          className="w-7 h-7 rounded-lg bg-stone-700 hover:bg-stone-600 flex items-center justify-center text-white cursor-pointer"
                          aria-label="Diminuir quantidade"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold w-5 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                          className="w-7 h-7 rounded-lg bg-ember-500 hover:bg-ember-600 flex items-center justify-center text-white cursor-pointer"
                          aria-label="Aumentar quantidade"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-2 text-stone-500 hover:text-rose-400 transition-colors cursor-pointer"
                      aria-label="Remover item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <form id="whatsapp-order-form" onSubmit={handleSendWhatsApp} className="space-y-4 pt-2 border-t border-stone-800">
                <h3 className="font-display text-base font-bold uppercase text-white">
                  Detalhes para o Atendimento
                </h3>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">
                    Seu Nome *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Ex: João Silva"
                      className="w-full bg-charcoal-800 border border-stone-700 focus:border-ember-500 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white placeholder-stone-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1.5">
                    Como deseja receber?
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryType('delivery')}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        deliveryType === 'delivery'
                          ? 'bg-ember-500/15 border-ember-500 text-ember-400'
                          : 'bg-charcoal-800 border-stone-700 text-stone-400'
                      }`}
                    >
                      <MapPin className="w-4 h-4" />
                      <span>Entrega (Delivery)</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryType('pickup')}
                      className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        deliveryType === 'pickup'
                          ? 'bg-ember-500/15 border-ember-500 text-ember-400'
                          : 'bg-charcoal-800 border-stone-700 text-stone-400'
                      }`}
                    >
                      <Store className="w-4 h-4" />
                      <span>Retirar no Balcão</span>
                    </button>
                  </div>
                </div>

                {deliveryType === 'delivery' && (
                  <div>
                    <label className="block text-xs font-medium text-stone-300 mb-1">
                      Endereço de Entrega *
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Rua, número, bairro e complemento"
                      className="w-full bg-charcoal-800 border border-stone-700 focus:border-ember-500 rounded-xl px-3 py-2.5 text-sm text-white placeholder-stone-500 focus:outline-none"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">
                    Preferência de Pagamento (combinado no chat)
                  </label>
                  <div className="relative">
                    <CreditCard className="w-4 h-4 text-stone-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    <select
                      value={paymentPreference}
                      onChange={(e) => setPaymentPreference(e.target.value)}
                      className="w-full bg-charcoal-800 border border-stone-700 focus:border-ember-500 rounded-xl pl-9 pr-3 py-2.5 text-sm text-white focus:outline-none"
                    >
                      <option value="Combinar no WhatsApp">Combinar direto no WhatsApp</option>
                      <option value="Pix (Chave enviada no WhatsApp)">Pix</option>
                      <option value="Cartão de Crédito/Débito na entrega">Cartão na entrega/balcão</option>
                      <option value="Dinheiro (Informar troco no chat)">Dinheiro</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-300 mb-1">
                    Observações (ponto da carne, tirar cebola, sabor do refri...)
                  </label>
                  <div className="relative">
                    <FileText className="w-4 h-4 text-stone-500 absolute left-3 top-3" />
                    <textarea
                      rows={2}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ex: Carne ao ponto, Coca-Cola Zero..."
                      className="w-full bg-charcoal-800 border border-stone-700 focus:border-ember-500 rounded-xl pl-9 pr-3 py-2 text-sm text-white placeholder-stone-500 focus:outline-none"
                    />
                  </div>
                </div>
              </form>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-5 border-t border-stone-800 bg-charcoal-800/90 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-stone-300">Subtotal dos itens</span>
              <span className="font-display text-2xl font-bold text-white">
                R$ {subtotal.toFixed(2).replace('.', ',')}
              </span>
            </div>
            <p className="text-[11px] text-stone-400 leading-snug">
              * Você será direcionado ao WhatsApp do proprietário para confirmar o pedido e combinar a forma de pagamento e entrega.
            </p>
            <button
              type="submit"
              form="whatsapp-order-form"
              className="w-full bg-emerald-600 hover:bg-emerald-500 active:scale-[0.99] text-white font-bold py-3.5 px-5 rounded-xl shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <MessageCircle className="w-5 h-5" />
              <span>Enviar Pedido no WhatsApp</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
