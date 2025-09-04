# 🚀 Guia Completo: Deploy na Vercel

## Opções de Deploy

Você tem **3 formas principais** de fazer deploy da sua landing page na Vercel:

### 1. 📁 **Deploy Direto (Mais Rápido)**
Faça upload direto da pasta `dist/` (build de produção)

### 2. 🔗 **Via GitHub (Recomendado)**
Conecte seu repositório GitHub para deploys automáticos

### 3. 💻 **Via CLI da Vercel**
Use a linha de comando para deploy direto

---

## 🎯 Método 1: Deploy Direto (Mais Simples)

### Passo a Passo:

1. **Acesse a Vercel**
   - Vá para [vercel.com](https://vercel.com)
   - Faça login ou crie uma conta gratuita

2. **Novo Projeto**
   - Clique em "New Project" ou "Add New..."
   - Selecione "Deploy"

3. **Upload da Pasta**
   - Arraste e solte a pasta `dist/` do seu projeto
   - Ou clique para selecionar a pasta `prontufisio-landing/dist/`

4. **Configurações**
   - Nome do projeto: `prontufisio-landing`
   - Framework: Vercel detecta automaticamente como "Static"
   - Clique em "Deploy"

5. **Pronto!**
   - Em poucos segundos sua landing page estará online
   - Você receberá uma URL como: `prontufisio-landing.vercel.app`

---

## 🔗 Método 2: Via GitHub (Recomendado para Atualizações)

### Vantagens:
- Deploy automático a cada push
- Histórico de versões
- Preview de branches
- Rollback fácil

### Passo a Passo:

1. **Subir para GitHub**
   ```bash
   cd prontufisio-landing
   git init
   git add .
   git commit -m "Initial commit - ProntuFisio Landing Page"
   git branch -M main
   git remote add origin https://github.com/SEU_USUARIO/prontufisio-landing.git
   git push -u origin main
   ```

2. **Conectar na Vercel**
   - Acesse [vercel.com/new](https://vercel.com/new)
   - Clique em "Import Git Repository"
   - Conecte sua conta GitHub
   - Selecione o repositório `prontufisio-landing`

3. **Configurações de Build**
   - Framework: React
   - Build Command: `pnpm run build`
   - Output Directory: `dist`
   - Install Command: `pnpm install`

4. **Deploy**
   - Clique em "Deploy"
   - Aguarde o build e deploy automático

---

## 💻 Método 3: Via CLI da Vercel

### Instalação:
```bash
npm i -g vercel
```

### Deploy:
```bash
cd prontufisio-landing
vercel --prod
```

### Siga as instruções:
- Login na Vercel
- Confirme configurações
- Deploy automático

---

## ⚙️ Configurações Importantes

### Para React/Vite:
```json
// vercel.json (opcional)
{
  "buildCommand": "pnpm run build",
  "outputDirectory": "dist",
  "framework": "vite"
}
```

### Variáveis de Ambiente:
Se precisar de variáveis de ambiente:
- Na Vercel Dashboard > Project Settings > Environment Variables
- Adicione as variáveis necessárias

---

## 🌐 Domínio Personalizado

### Após o Deploy:
1. Vá para Project Settings > Domains
2. Adicione seu domínio personalizado
3. Configure DNS conforme instruções
4. SSL automático incluído

---

## 📊 Monitoramento

### Analytics Inclusos:
- Visitantes únicos
- Page views
- Performance metrics
- Core Web Vitals

### Acesso:
- Dashboard da Vercel > Analytics
- Dados em tempo real

---

## 🔄 Atualizações Futuras

### Via GitHub (Automático):
- Faça alterações no código
- Commit e push para main
- Deploy automático na Vercel

### Via CLI:
```bash
vercel --prod
```

### Via Dashboard:
- Upload nova versão da pasta `dist/`

---

## 💡 Dicas Importantes

### ✅ **Antes do Deploy:**
- Teste localmente: `pnpm run dev`
- Gere build: `pnpm run build`
- Teste build: `pnpm run preview`

### ⚡ **Otimizações:**
- Imagens já otimizadas ✓
- CSS minificado ✓
- JavaScript comprimido ✓
- Lazy loading implementado ✓

### 🔒 **Segurança:**
- HTTPS automático ✓
- Headers de segurança ✓
- DDoS protection ✓

---

## 🎯 Recomendação

**Para sua landing page do ProntuFisio, recomendo o Método 1 (Deploy Direto)** por ser:
- Mais rápido (2 minutos)
- Sem necessidade de Git
- Perfeito para landing pages estáticas
- Fácil de atualizar quando necessário

Sua pasta `dist/` já está pronta com todos os arquivos otimizados!

---

## 📞 Suporte

Se tiver dúvidas:
- Documentação: [vercel.com/docs](https://vercel.com/docs)
- Suporte: [vercel.com/support](https://vercel.com/support)
- Community: [github.com/vercel/vercel/discussions](https://github.com/vercel/vercel/discussions)

