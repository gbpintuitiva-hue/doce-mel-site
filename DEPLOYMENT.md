# 🚀 Guia de Deploy - Doce Mel

## Opção 1: Vercel (Recomendado)

### Passo 1: Fazer Upload para GitHub

```bash
git add .
git commit -m "Initial commit: Doce Mel site"
git push origin main
```

### Passo 2: Conectar ao Vercel

1. Acesse https://vercel.com
2. Clique em "New Project"
3. Conecte sua conta GitHub
4. Selecione o repositório `mr-clinica`
5. Configure:
   - Framework Preset: Next.js
   - Root Directory: `doce-mel-site`
   - Build Command: `npm run build`
   - Output Directory: `.next`

### Passo 3: Variáveis de Ambiente

Adicione no Vercel Dashboard:

```env
NEXT_PUBLIC_WHATSAPP_NUMBER=+55119999999999
NEXT_PUBLIC_INSTAGRAM_URL=https://instagram.com/docemelpadaria
NEXT_PUBLIC_FACEBOOK_URL=https://facebook.com/docemelpadaria
NEXT_PUBLIC_EMAIL=contato@docemel.com.br
```

### Passo 4: Deploy

Clique em "Deploy" - Vercel automaticamente fará build e deploy!

### Passo 5: Domínio

1. Compre um domínio em Namecheap, GoDaddy, ou similar
2. No Vercel, vá em "Settings" > "Domains"
3. Adicione seu domínio
4. Configure os nameservers do registrador

---

## Opção 2: Netlify

### Passo 1: Connect

1. Acesse https://netlify.com
2. Clique em "New site from Git"
3. Conecte GitHub, selecione repo

### Passo 2: Configurar Build

- Build command: `npm run build`
- Publish directory: `.next`
- Root directory: `doce-mel-site`

### Passo 3: Variáveis

Adicione as mesmas variáveis no Netlify UI

### Passo 4: Deploy

Netlify fará deploy automático!

---

## Opção 3: Railway

### Deploy com Railway

```bash
# Instalar CLI
npm install -g @railway/cli

# Login
railway login

# Criar projeto
railway init

# Deploy
railway up
```

---

## Opção 4: AWS Amplify

```bash
# Instalar Amplify CLI
npm install -g @aws-amplify/cli

# Configurar
amplify init

# Deploy
amplify publish
```

---

## Opção 5: Dockerfile (Docker/VPS)

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

Deploy com:
```bash
docker build -t doce-mel .
docker run -p 3000:3000 doce-mel
```

---

## Configuração de Domínio

### DNS Records

Para apontar seu domínio:

```
Type: A Record / CNAME
Name: @ (ou www)
Value: <valor-fornecido-pela-plataforma>
TTL: 3600
```

### SSL/HTTPS

✅ Vercel, Netlify, Railway, AWS Amplify configuram SSL automaticamente

Para VPS:
```bash
sudo certbot certonly --standalone -d docemel.com.br
```

---

## Monitoramento Pós-Deploy

### Google Analytics
```html
<!-- Adicionar ao head -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Sentry (Error Tracking)
```bash
npm install @sentry/nextjs
```

### Vercel Analytics
✅ Automático em Vercel!

---

## CI/CD Pipeline

### GitHub Actions (.github/workflows/deploy.yml)

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      
      - run: npm ci
      - run: npm run build
      - run: npm run lint
      
      - name: Deploy to Vercel
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
        run: vercel --prod
```

---

## Troubleshooting

### Build Error: "Out of Memory"
```bash
NODE_OPTIONS=--max_old_space_size=4096 npm run build
```

### Slow Performance
- [ ] Ativar Image Optimization
- [ ] Habilitar Compression
- [ ] Implementar Caching Headers
- [ ] Usar CDN

### Problema com Variáveis de Ambiente
- [ ] Verificar nomes das variáveis
- [ ] Redeployar após adicionar
- [ ] Usar `NEXT_PUBLIC_` prefix para client-side

### 404 em Produção
- [ ] Verificar routing
- [ ] Confirmar App Router config
- [ ] Checar baseUrl

---

## Comandos Úteis

```bash
# Build local
npm run build

# Teste de produção local
npm run build && npm start

# Análise de bundle
npm run build -- --analyze

# Linting
npm run lint

# Dev mode
npm run dev
```

---

## Checklist Pré-Produção

- [ ] Todos os links funcionando
- [ ] Imagens carregando
- [ ] Mobile responsivo
- [ ] Performance ≥80 Lighthouse
- [ ] SEO basics OK
- [ ] Formulário funcionando
- [ ] WhatsApp link correto
- [ ] Horários atualizados

---

**Dúvidas?** Consulte a documentação oficial do Next.js e da plataforma escolhida!
