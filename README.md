# 🐝 Doce Mel - Panificadora & Confeitaria Premium

[![Vercel](https://img.shields.io/badge/deploy-vercel-000000?style=flat&logo=vercel)](https://doce-mel-site.vercel.app) [![License](https://img.shields.io/badge/license-Proprietary-orange)]()

Website moderno e premium para a Panificadora e Confeitaria Doce Mel, desenvolvido com Next.js 14, TypeScript, Tailwind CSS e otimizado para PWA.

**Demo (produção):** https://doce-mel-site.vercel.app


## ✨ Características

### Design Premium
- **Paleta de Cores Premium**: Dourado (#F6B800), Amarelo Mel (#FFC107), Branco, Preto, Bege
- **Glassmorphism**: Efeitos modernos e elegantes
- **Animações Suaves**: Transições fluidas com Framer Motion
- **Parallax**: Efeitos de profundidade
- **100% Responsivo**: Funciona perfeitamente em todos os dispositivos

### Seções Principais
1. **Hero Section** - Imagem de fundo com logo, título e botões CTA
2. **Navbar** - Transparente que fica branca ao scroll
3. **Sobre** - História e diferenciais da marca
4. **Produtos** - Catálogo interativo com filtros por categoria
5. **Destaques** - Produtos em destaque com animações
6. **Promoções** - Banner com ofertas especiais
7. **Depoimentos** - Carrossel automático de clientes
8. **Contato** - Formulário elegante e informações
9. **Footer** - Links, redes sociais e informações

### Funcionalidades
- ✅ Catálogo de produtos integrado com preços
- ✅ Botão WhatsApp flutuante
- ✅ Botão voltar ao topo
- ✅ Lazy loading
- ✅ SEO otimizado
- ✅ Dark mode ready
- ✅ Integração com redes sociais
- ✅ Mapa Google integrado

## 🛠️ Tech Stack

- **Next.js 14** - Framework React moderno
- **TypeScript** - Type safety
- **Tailwind CSS** - Estilização
- **Framer Motion** - Animações
- **Lucide Icons** - Ícones
- **React Hot Toast** - Notificações
- **Zustand** - State management

## 🚀 Instalação

### Pré-requisitos
- Node.js 18+ 
- npm, yarn, ou bun

### Passos

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd doce-mel-site
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
# ou
bun install
```

3. **Configure as variáveis de ambiente**
Crie um arquivo `.env.local` na raiz do projeto:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=+55119999999999
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/docemelpadaria
NEXT_PUBLIC_FACEBOOK_URL=https://facebook.com/docemelpadaria
```

4. **Execute o servidor de desenvolvimento**
```bash
npm run dev
# ou
yarn dev
# ou
bun dev
```

5. **Abra no navegador**
Visite [http://localhost:3000](http://localhost:3000)

## 📁 Estrutura do Projeto

```
src/
├── app/
│   ├── layout.tsx        # Layout principal
│   ├── page.tsx          # Página home
│   └── globals.css       # Estilos globais
├── components/
│   ├── Navbar.tsx        # Navegação
│   ├── Hero.tsx          # Seção hero
│   ├── About.tsx         # Sobre
│   ├── Products.tsx      # Produtos
│   ├── Highlights.tsx    # Destaques
│   ├── Promotions.tsx    # Promoções
│   ├── Testimonials.tsx  # Depoimentos
│   ├── Contact.tsx       # Contato
│   ├── Footer.tsx        # Rodapé
│   ├── ScrollToTop.tsx   # Botão voltar ao topo
│   ├── WhatsAppButton.tsx # Botão WhatsApp
│   └── index.ts          # Exports
└── data/
    └── constants.ts      # Dados e configurações
```

## 🎨 Customização

### Cores
Edite o `tailwind.config.ts` para customizar as cores:

```typescript
colors: {
  'gold': '#F6B800',
  'honey': '#FFC107',
  'beige': '#FFF7E8',
  // ... mais cores
}
```

### Conteúdo
Atualize os dados em `src/data/constants.ts`:
- Produtos
- Contato
- Redes sociais
- Depoimentos

### Fontes
As fontes são importadas do Google Fonts em `src/app/layout.tsx`:
- Playfair Display (títulos)
- Poppins (corpo)

## 📦 Build

### Build para produção
```bash
npm run build
npm start
```

### Build análise
```bash
npm run build -- --analyze
```

## 🔒 Segurança

- ✅ Next.js 14 com segurança built-in
- ✅ Proteção contra XSS
- ✅ CSP headers
- ✅ Validação de formulários

## 🚀 Deploy

### Vercel (Recomendado)
1. Push seu código para GitHub
2. Conecte seu repositório no [Vercel](https://vercel.com)
3. Deploy automático

### Outras plataformas
O projeto pode ser deployado em:
- Netlify
- AWS
- Google Cloud
- Digital Ocean

## 📝 Licença

Este projeto é propriedade da Doce Mel. Todos os direitos reservados.

## 👨‍💼 Suporte

Para suporte, entre em contato:
- 📞 +55 (11) 99999-9999
- 📧 contato@docemel.com.br
- 📲 WhatsApp

## 🙏 Créditos

Desenvolvido com ❤️ para a Doce Mel - Panificadora & Confeitaria Premium

---

**Última atualização**: Julho 2026
