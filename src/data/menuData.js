export const WHATSAPP_NUMBER = "5517999999999"; // Substitua pelo WhatsApp real da hamburgueria (DDI + DDD + Número)

export const STORE_INFO = {
  name: "Brasa & Fogo Burger",
  tagline: "Hambúrguer artesanal de verdade, selado na brasa de lenha frutífera.",
  address: "Rua das Figueiras, 482 — Vila Gastronômica",
  hours: "Terça a Domingo • 18h30 às 23h30",
  prepTime: "30 a 45 min",
  deliveryNote: "Taxa de entrega e forma de pagamento (Pix, Cartão ou Dinheiro) combinadas diretamente no WhatsApp com nosso atendente.",
};

export const MENU_ITEMS = [
  {
    id: "burger-1",
    category: "burgers",
    name: "Brasa Clássico da Casa",
    badge: "Mais Pedido",
    price: 34.90,
    weight: "180g",
    description: "Pão brioche amanteigado selado na chapa, blend bovino 180g (acém, peito e tutano) assado na brasa, queijo cheddar inglês derretido, cebola roxa caramelizada no açúcar mascavo e maionese defumada artesanal.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    tags: ["Blend 180g", "Brioche", "Maionese Defumada"]
  },
  {
    id: "burger-2",
    category: "burgers",
    name: "Inferno Bacon & Gorgonzola",
    badge: "Intenso",
    price: 39.90,
    weight: "180g",
    description: "Pão australiano escuro, hambúrguer 180g na parrilla, creme de queijo gorgonzola artesanal, fatias crocantes de bacon defumado na lenha de macieira e geleia de pimenta dedo-de-moça agridoce.",
    image: "https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=900&q=80",
    tags: ["Pão Australiano", "Bacon Defumado", "Geleia de Pimenta"]
  },
  {
    id: "burger-3",
    category: "burgers",
    name: "Duplo Smash Brasa Melt",
    badge: "Crocante",
    price: 36.50,
    weight: "2x 100g",
    description: "Dois discos smash de 100g prensados na chapa quente com crostinha de Maillard, dupla camada de cheddar cremoso, picles artesanal agridoce da casa e molho especial estilo americano no pão de batata.",
    image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=900&q=80",
    tags: ["2x Smash 100g", "Cheddar Duplo", "Pão de Batata"]
  },
  {
    id: "burger-4",
    category: "burgers",
    name: "Costela Defumada 12h",
    badge: "Especial",
    price: 42.90,
    weight: "200g",
    description: "Pão brioche tostado, burger 160g + 60g de costela bovina desfiada e defumada por 12 horas no pit smoker, queijo prato maçaricado, crispy de cebola dourada e barbecue rústico de café.",
    image: "https://images.unsplash.com/photo-1586190848861-99aa4a171e90?auto=format&fit=crop&w=900&q=80",
    tags: ["Costela 12h", "Queijo Maçaricado", "BBQ de Café"]
  },
  {
    id: "burger-5",
    category: "burgers",
    name: "Trufado & Cogumelos",
    badge: "Gourmet",
    price: 41.00,
    weight: "180g",
    description: "Pão brioche de fermentação natural, blend 180g suculento, queijo gruyère derretido, mix de cogumelos shimeji e paris salteados na manteiga de ervas e aioli de trufas negras.",
    image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?auto=format&fit=crop&w=900&q=80",
    tags: ["Queijo Gruyère", "Cogumelos Frescos", "Aioli Trufado"]
  },
  {
    id: "burger-6",
    category: "burgers",
    name: "Veggie Fogo & Grão",
    badge: "Vegetariano",
    price: 33.90,
    weight: "160g",
    description: "Hambúrguer artesanal de grão-de-bico defumado, cogumelos e especiarias selado na chapa, queijo muçarela de búfala, rúcula selvagem fresca, tomate confit e pesto de manjericão no pão brioche.",
    image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=900&q=80",
    tags: ["100% Vegetariano", "Muçarela de Búfala", "Tomate Confit"]
  },
  {
    id: "combo-1",
    category: "combos",
    name: "Combo Individual Brasa",
    badge: "Economize R$ 8",
    price: 46.90,
    weight: "Completo",
    description: "1 Brasa Clássico da Casa (180g) + 1 Porção individual de Batatas Rústicas com alecrim e páprica defumada + 1 Maionese verde da casa + 1 Refrigerante Lata 350ml à escolha.",
    image: "https://images.unsplash.com/photo-1610614819513-58e34989848b?auto=format&fit=crop&w=900&q=80",
    tags: ["Burger + Fritas + Refri", "Maionese Inclusa"]
  },
  {
    id: "combo-2",
    category: "combos",
    name: "Combo Duplo Casal na Brasa",
    badge: "Ideal p/ 2",
    price: 84.90,
    weight: "2 Pessoas",
    description: "2 Hambúrgueres à sua escolha (Brasa Clássico ou Duplo Smash) + 1 Porção grande de Batata Cheddar & Bacon crocante + 2 Maioneses artesanais + 2 Refrigerantes Lata ou Sucos Naturais.",
    image: "https://images.unsplash.com/photo-1551782450-a2132b4ba21d?auto=format&fit=crop&w=900&q=80",
    tags: ["2 Burgers", "Batata Cheddar & Bacon", "2 Bebidas"]
  },
  {
    id: "combo-3",
    category: "combos",
    name: "Combo Galera da Parrilla (4 Pessoas)",
    badge: "Mais Vantajoso",
    price: 159.90,
    weight: "4 Pessoas",
    description: "4 Hambúrgueres artesanais (2 Brasa Clássico + 2 Duplo Smash) + 2 Porções grandes de Fritas Rústicas + 10 Anéis de Cebola empanados + 1 Refrigerante 2L (Coca-Cola ou Guaraná).",
    image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?auto=format&fit=crop&w=900&q=80",
    tags: ["4 Burgers", "2 Fritas + Onion Rings", "Refri 2L"]
  },
  {
    id: "side-1",
    category: "sides",
    name: "Batatas Rústicas da Casa",
    badge: "Crocante",
    price: 18.90,
    weight: "300g",
    description: "Batatas cortadas artesanalmente com casca, fritas até ficarem douradas por fora e macias por dentro, finalizadas com flor de sal, alecrim fresco e páprica defumada. Acompanha maionese de alho assado.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80",
    tags: ["300g", "Alecrim & Páprica", "Molho Incluso"]
  },
  {
    id: "side-2",
    category: "sides",
    name: "Fritas Cheddar & Bacon Defumado",
    badge: "Favorita",
    price: 26.90,
    weight: "400g",
    description: "Porção generosa de batatas palito crocantes cobertas com creme quente de cheddar inglês, cubos de bacon defumado na lenha e cebolinha fresca picada.",
    image: "https://images.unsplash.com/photo-1585109649139-366815a0d713?auto=format&fit=crop&w=900&q=80",
    tags: ["400g", "Cheddar Cremoso", "Muito Bacon"]
  },
  {
    id: "side-3",
    category: "sides",
    name: "Onion Rings Artesanais",
    badge: "Empanado",
    price: 22.90,
    weight: "12 unid.",
    description: "Anéis grandes de cebola doce empanados na farinha panko temperada, super sequinhos e crocantes. Acompanha molho barbecue defumado da casa.",
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=900&q=80",
    tags: ["Farinha Panko", "12 Unidades", "Molho BBQ"]
  },
  {
    id: "drink-1",
    category: "drinks",
    name: "Soda Italiana de Frutas Vermelhas",
    badge: "Refrescante",
    price: 14.90,
    weight: "400ml",
    description: "Água com gás bem gelada, xarope artesanal de morango, amora e framboesa, fatias de limão siciliano e folhas frescas de hortelã.",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=900&q=80",
    tags: ["400ml", "Xarope Artesanal", "Sem Álcool"]
  },
  {
    id: "drink-2",
    category: "drinks",
    name: "Limonada Suíça Cremosa",
    badge: "Natural",
    price: 12.90,
    weight: "400ml",
    description: "Feita na hora com limões tahiti frescos, gelo triturado e toque suave de leite condensado para equilibrar a acidez.",
    image: "https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9e?auto=format&fit=crop&w=900&q=80",
    tags: ["400ml", "Feita na Hora"]
  },
  {
    id: "drink-3",
    category: "drinks",
    name: "Milkshake de Nutella & Ninho",
    badge: "Sobremesa",
    price: 22.90,
    weight: "450ml",
    description: "Sorvete artesanal de creme batido com creme de avelã Nutella, leite Ninho cremoso, borda trufada e chantilly fresco.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=900&q=80",
    tags: ["450ml", "Nutella Original"]
  },
  {
    id: "drink-4",
    category: "drinks",
    name: "Coca-Cola / Guaraná Antarctica (Lata)",
    badge: "Gelada",
    price: 7.50,
    weight: "350ml",
    description: "Refrigerante lata 350ml trincando de gelado. Informe o sabor (Coca-Cola Normal, Coca Zero ou Guaraná) na observação do pedido.",
    image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=900&q=80",
    tags: ["350ml", "Lata"]
  },
  {
    id: "drink-5",
    category: "drinks",
    name: "Chopp IPA Artesanal Local (Garrafa)",
    badge: "Cerveja Artesanal",
    price: 19.90,
    weight: "500ml",
    description: "Cerveja artesanal estilo American IPA de cervejaria parceira local, notas cítricas de lúpulo e amargor equilibrado que harmoniza perfeitamente com carne na brasa.",
    image: "https://images.unsplash.com/photo-1535958636474-b021ee887b13?auto=format&fit=crop&w=900&q=80",
    tags: ["500ml", "IPA Artesanal", "+18 Anos"]
  }
];

export const AMBIANCE_GALLERY = [
  {
    title: "Nossa Parrilla na Brasa",
    subtitle: "Fogo alto, lenha frutífera e selagem perfeita em cada disco.",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Salão Rústico & Acolhedor",
    subtitle: "Iluminação quente, madeira de demolição e clima descontraído para reunir amigos e família.",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Ingredientes Frescos Todos os Dias",
    subtitle: "Pães assados na madrugada, carnes moídas diariamente e molhos 100% autorais.",
    image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=900&q=80"
  }
];
