# 🎯 Checklist de Produção - Doce Mel

## Antes do Deploy

### Configurações Iniciais
- [ ] Atualizar telefone e WhatsApp em `src/data/constants.ts`
- [ ] Atualizar email de contato
- [ ] Atualizar endereço e localização
- [ ] Adicionar endereço correto no Google Maps

### Conteúdo
- [ ] Revisar todos os textos
- [ ] Corrigir descrições de produtos
- [ ] Validar preços
- [ ] Atualizar horários de funcionamento

### Imagens
- [ ] Colocar logo real em `/public/images/`
- [ ] Adicionar imagens dos produtos
- [ ] Adicionar fotos da loja
- [ ] Otimizar todas as imagens (PNG/WebP)

### Redes Sociais
- [ ] Configurar links do Instagram
- [ ] Configurar links do Facebook
- [ ] Adicionar feed do Instagram (opcional)
- [ ] Verificar credenciais

### Email
- [ ] Configurar serviço de email (SendGrid, Resend, etc)
- [ ] Testar formulário de contato
- [ ] Configurar templates de email

### Pagamentos (Opcional)
- [ ] Integrar Stripe/PayPal/Mercado Pago
- [ ] Testar fluxo de pagamento
- [ ] Configurar webhooks

### SEO
- [ ] Gerar sitemap.xml
- [ ] Adicionar robots.txt
- [ ] Verificar no Google Search Console
- [ ] Verificar no Bing Webmaster Tools
- [ ] Testar com Lighthouse

### Performance
- [ ] Testar com PageSpeed Insights
- [ ] Validar Core Web Vitals
- [ ] Testar em dispositivos móveis
- [ ] Testar em diferentes navegadores

### Segurança
- [ ] Habilitar HTTPS
- [ ] Configurar Headers de Segurança
- [ ] Implementar rate limiting
- [ ] Testar CORS

### Analytics
- [ ] Adicionar Google Analytics
- [ ] Configurar eventos tracking
- [ ] Adicionar Google Tag Manager (opcional)
- [ ] Configurar Sentry para erros

### PWA (Opcional)
- [ ] Gerar ícones de app
- [ ] Configurar manifest.json
- [ ] Testar service worker
- [ ] Testar instalação em home screen

### Teste Final
- [ ] Testar navegação completa
- [ ] Testar formulários
- [ ] Testar links internos/externos
- [ ] Testar carrossel de depoimentos
- [ ] Testar botão WhatsApp
- [ ] Testar scroll-to-top
- [ ] Testar responsividade

### Deploy
- [ ] Fazer deploy em Vercel/Netlify
- [ ] Configurar domínio
- [ ] Testar SSL
- [ ] Configurar redirects
- [ ] Configurar backups automáticos

---

## Próximos Passos Pós-Deploy

1. **Monitorar Performance**: Usar Vercel Analytics, Sentry
2. **Coletar Feedback**: Adicionar chat widget (Crisp, Zendesk)
3. **Newsletter**: Integrar Mailchimp/ConvertKit
4. **Agendamento**: Integrar sistema de agendamento se necessário
5. **Inventário**: Adicionar sistema de controle de estoque

---

## Links Úteis

- Vercel: https://vercel.com
- Next.js Docs: https://nextjs.org/docs
- Tailwind CSS: https://tailwindcss.com
- Google Analytics: https://analytics.google.com
- SendGrid: https://sendgrid.com
- Stripe: https://stripe.com
