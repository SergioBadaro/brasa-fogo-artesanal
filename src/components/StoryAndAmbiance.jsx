import React from 'react';
import { Flame, Award, Heart, MapPin, Clock, Phone } from 'lucide-react';
import { AMBIANCE_GALLERY, STORE_INFO } from '../data/menuData';

export default function StoryAndAmbiance() {
  return (
    <>
      <section id="historia" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=700&q=80"
                alt="Churrasqueira parrilla com hambúrgueres na brasa"
                className="rounded-2xl h-64 sm:h-80 w-full object-cover border border-stone-800 shadow-lg"
              />
              <img
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=80"
                alt="Preparo artesanal do hambúrguer"
                className="rounded-2xl h-64 sm:h-80 w-full object-cover border border-stone-800 shadow-lg mt-8"
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 text-ember-400 font-semibold text-sm uppercase tracking-wider">
                <Heart className="w-4 h-4" /> Nossa História
              </span>

              <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white leading-tight">
                De uma churrasqueira de quintal para a <span className="text-gradient">mesa da sua família.</span>
              </h2>

              <p className="text-stone-300 leading-relaxed">
                A <strong className="text-white">Brasa &amp; Fogo Burger</strong> nasceu em 2021 da paixão de dois irmãos pelo churrasco de verdade e pela alquimia de fazer um hambúrguer sem atalhos. Começamos assando apenas aos fins de semana para amigos do bairro, testando cortes bovinos até chegar ao nosso blend exclusivo de acém, peito e tutano.
              </p>

              <p className="text-stone-400 leading-relaxed">
                Aqui não existe hambúrguer congelado nem molho industrializado. Todos os dias pela manhã preparamos nossa maionese defumada, caramelizamos cebolas no fogo baixo e recebemos pães fresquinhos da padaria parceira. Somos uma empresa local, feita de gente apaixonada pelo que serve.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 pt-2">
                <div className="bg-charcoal-800/80 p-4 rounded-xl border border-stone-800">
                  <Flame className="w-6 h-6 text-ember-500 mb-2" />
                  <h4 className="font-bold text-white text-sm">Brasa de Lenha Frutífera</h4>
                  <p className="text-xs text-stone-400 mt-1">
                    Defumação suave e crosta caramelizada que só o fogo real proporciona.
                  </p>
                </div>
                <div className="bg-charcoal-800/80 p-4 rounded-xl border border-stone-800">
                  <Award className="w-6 h-6 text-amber-400 mb-2" />
                  <h4 className="font-bold text-white text-sm">Atendimento Próximo</h4>
                  <p className="text-xs text-stone-400 mt-1">
                    Você fala direto com nossa equipe no WhatsApp, sem robôs engessados.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="ambiente" className="py-20 bg-charcoal-800/40 border-t border-stone-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-ember-400 font-semibold text-sm uppercase tracking-wider">
              Venha nos Visitar ou Peça em Casa
            </span>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase text-white">
              Nosso <span className="text-gradient">Ambiente &amp; Cozinha</span>
            </h2>
            <p className="text-stone-400 text-sm sm:text-base">
              Um espaço rústico, aconchegante e com cheiro irresistível de brasa acesa esperando por você.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {AMBIANCE_GALLERY.map((photo, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl overflow-hidden border border-stone-800 h-80 shadow-xl"
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/30 to-transparent" />
                <div className="absolute bottom-5 left-5 right-5">
                  <h3 className="font-display text-xl font-bold text-white">{photo.title}</h3>
                  <p className="text-xs text-stone-300 mt-1 leading-relaxed">{photo.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          <div
            id="contato"
            className="mt-12 bg-charcoal-900 border border-stone-800 rounded-3xl p-6 sm:p-10 grid md:grid-cols-3 gap-8 items-center"
          >
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-ember-500/10 text-ember-400 border border-ember-500/20">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-white uppercase">Endereço</h4>
                <p className="text-sm text-stone-300 mt-1">{STORE_INFO.address}</p>
                <p className="text-xs text-stone-500 mt-1">Retirada no balcão ou Delivery</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400 border border-amber-500/20">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-white uppercase">Horário</h4>
                <p className="text-sm text-stone-300 mt-1">{STORE_INFO.hours}</p>
                <p className="text-xs text-stone-500 mt-1">Feriados consulte no WhatsApp</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-display text-lg font-bold text-white uppercase">Atendimento Direto</h4>
                <p className="text-sm text-stone-300 mt-1">Pagamento combinado no WhatsApp</p>
                <p className="text-xs text-emerald-400 mt-1">Pix • Crédito • Débito • Dinheiro</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
