# 🎯 Guia de Integração - Doce Mel

## Integrações Disponíveis

### WhatsApp
- **Número**: +55 (11) 99999-9999
- **Endpoints**: 
  - Link direto: `https://wa.me/5511999999999`
  - Com mensagem personalizada: `https://wa.me/5511999999999?text=<sua_mensagem>`

### Google Maps
- **Endereço**: Rua das Flores, 123 - São Paulo, SP
- **Embed**: Iframe Google Maps integrado na seção de contato

### Redes Sociais
- Instagram: https://instagram.com/docemelpadaria
- Facebook: https://facebook.com/docemelpadaria

## Email

Para receber emails do formulário de contato, implemente:

```typescript
// API Route: src/app/api/contact/route.ts
import nodemailer from 'nodemailer'

export async function POST(request: Request) {
  const { name, email, phone, message } = await request.json()
  
  // Implementar envio de email aqui
  // Usar SMTP ou serviço como SendGrid, Resend, etc
}
```

## CMS - Gerenciar Produtos

### Opções recomendadas:
1. **Supabase** - Backend com PostgreSQL
2. **Sanity.io** - CMS headless
3. **Contentful** - CMS com dashboard intuitivo
4. **Strapi** - CMS open-source

### Exemplo com Supabase:

```typescript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(url, key)

// Buscar produtos
const { data: products } = await supabase
  .from('products')
  .select('*')

// Adicionar produto
await supabase
  .from('products')
  .insert([{ name, price, category }])
```

## Pagamento Online

### Opções:
1. **Stripe** - Cartão de crédito
2. **PayPal** - Múltiplos métodos
3. **PagSeguro** - Brasil
4. **Mercado Pago** - Brasil

## Análitica

### Google Analytics
```typescript
// Adicionar ao layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google'

export default function RootLayout() {
  return (
    <>
      <GoogleAnalytics gaId="G-XXXXXXXXXX" />
      {/* ... */}
    </>
  )
}
```

## SEO

### Meta Tags
- ✅ Title e Description
- ✅ Open Graph
- ✅ Twitter Cards
- ✅ Structured Data (Schema.org)

### Sitemap
```typescript
// src/app/sitemap.ts
export default function sitemap() {
  return [
    {
      url: 'https://docemel.com.br',
      lastModified: new Date(),
      priority: 1,
    },
    {
      url: 'https://docemel.com.br/#produtos',
      lastModified: new Date(),
      priority: 0.8,
    },
  ]
}
```

## PWA

Para habilitar PWA:

```typescript
// next.config.js
const withPWA = require('next-pwa')({
  dest: 'public',
  register: true,
  skipWaiting: true,
})

module.exports = withPWA({
  // ... outras configs
})
```

## Deploy

### Vercel (Recomendado)
```bash
vercel deploy
```

### Outras plataformas
- Netlify
- AWS Amplify
- Railway
- Render

## Ambiente de Desenvolvimento

### Variáveis .env.local
```env
NEXT_PUBLIC_WHATSAPP_NUMBER=+55119999999999
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/docemelpadaria
NEXT_PUBLIC_FACEBOOK_URL=https://facebook.com/docemelpadaria
NEXT_PUBLIC_EMAIL=contato@docemel.com.br
```

## Monitoramento

### Recomendações:
- Sentry (Error tracking)
- LogRocket (Session replay)
- PostHog (Analytics)
- DataDog (Performance)

## Checklist de Produção

- [ ] SSL/HTTPS habilitado
- [ ] Cores e logos corretos
- [ ] Textos finais do cliente
- [ ] Imagens otimizadas
- [ ] Email configurado
- [ ] SEO validado
- [ ] Mobile testado
- [ ] Performance otimizada
- [ ] Backup configurado
- [ ] Monitoramento ativo

---

**Próximos passos**: Escolher um CMS e backend para integração de produtos, configurar email transacional e implementar pagamentos online.
