# Brasa & Fogo Burger — Cardápio Online & Landing Page

Landing page e cardápio online da Brasa & Fogo Burger, desenvolvidos com **React, Vite, Tailwind CSS e Lucide Icons**.

O projeto apresenta o cardápio por categorias, carrinho de pedidos e finalização pelo WhatsApp.

## Como abrir e rodar no VS Code

1. Abra a pasta do projeto no **VS Code**.
2. Abra o terminal integrado (`Ctrl + '`).
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```

O Vite exibirá o endereço local para acessar o site, normalmente `http://localhost:5173`.

## Configuração

As informações da loja e o cardápio ficam em `src/data/menuData.js`.

Configure o número real do WhatsApp da hamburgueria no formato DDI + DDD + número:

```js
export const WHATSAPP_NUMBER = "5517999999999";
```

Remova o comentário de substituição após informar o número real.

## Scripts disponíveis

- `npm run dev` inicia o servidor de desenvolvimento.
- `npm run build` gera a versão de produção na pasta `dist`.
- `npm run preview` permite visualizar a versão de produção localmente.

## Estrutura principal

- `src/App.jsx`: composição da página.
- `src/components`: componentes da interface.
- `src/data/menuData.js`: dados da loja e itens do cardápio.
- `src/index.css`: estilos globais e configuração visual.
