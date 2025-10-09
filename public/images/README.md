# Estrutura de Imagens Padronizada

Esta documentação descreve a estrutura padronizada de imagens para o projeto, permitindo reutilização total entre diferentes aplicações.

## 📁 Estrutura de Arquivos

### Logos
- `logo-app.svg` - Logo principal da aplicação
- `logo-app-contraste.svg` - Logo para modo de alto contraste

### Favicon
- `favicon.png` - Ícone do navegador (32x32px)

### Open Graph
- `og-image.jpg` - Imagem para compartilhamento em redes sociais (1200x630px)

### Ícones PWA
- `pwa-icon-72.png` - 72x72px
- `pwa-icon-96.png` - 96x96px  
- `pwa-icon-128.png` - 128x128px
- `pwa-icon-144.png` - 144x144px
- `pwa-icon-152.png` - 152x152px
- `pwa-icon-192.png` - 192x192px
- `pwa-icon-384.png` - 384x384px
- `pwa-icon-512.png` - 512x512px

## 🎨 Especificações Técnicas

### Logos
- **Formato**: SVG (vetorial)
- **Proporção**: Recomendado quadrado ou retangular equilibrado
- **Cores**: Seguir paleta GOV.BR (#1351b4)
- **Auto Contraste**: Versão otimizada para alto contraste

### Favicon
- **Formato**: PNG (com transparência)
- **Tamanho**: 32x32px ou 64x64px
- **Fundo**: Transparente

### Open Graph Image
- **Formato**: JPG (otimizado) ou PNG
- **Tamanho**: 1200x630px (proporção 1.91:1)
- **Qualidade**: Alta resolução para redes sociais

### Ícones PWA
- **Formato**: PNG (com transparência)
- **Fundo**: Transparente
- **Cores**: Seguir identidade visual da aplicação
- **Qualidade**: Alta resolução para todos os tamanhos

## 🔧 Configuração JSON

As imagens são referenciadas no arquivo `public/data/guia-clima-base.json`:

```json
{
  "branding": {
    "logo": "/images/logo-app.svg",
    "logoContraste": "/images/logo-app-contraste.svg",
    "favicon": "/images/favicon.png"
  },
  "seo": {
    "ogImage": "/images/og-image.jpg"
  }
}
```

## 🚀 Como Reutilizar

Para criar uma nova aplicação usando esta estrutura:

1. **Criar novas imagens** seguindo as especificações
2. **Substituir arquivos** na pasta `/images/`
3. **Atualizar JSON** de configuração
4. **Pronto!** A aplicação terá nova identidade visual

## 💡 Dicas para Designers

- **Consistência**: Manter identidade visual entre todas as imagens
- **Acessibilidade**: Garantir contraste adequado
- **Performance**: Otimizar tamanhos de arquivo
- **Branding**: Seguir diretrizes GOV.BR quando aplicável

## 📋 Checklist de Imagens

- [ ] `logo-app.svg` (logo principal)
- [ ] `logo-app-contraste.svg` (logo alto contraste)
- [ ] `favicon.png` (32x32px)
- [ ] `og-image.jpg` (1200x630px)
- [ ] `pwa-icon-72.png` (72x72px)
- [ ] `pwa-icon-96.png` (96x96px)
- [ ] `pwa-icon-128.png` (128x128px)
- [ ] `pwa-icon-144.png` (144x144px)
- [ ] `pwa-icon-152.png` (152x152px)
- [ ] `pwa-icon-192.png` (192x192px)
- [ ] `pwa-icon-384.png` (384x384px)
- [ ] `pwa-icon-512.png` (512x512px)

## 🔄 Manutenção

- **Atualizações**: Substituir arquivos diretamente
- **Compatibilidade**: Manter nomes e formatos
- **Testes**: Verificar funcionamento após mudanças
- **Backup**: Manter versões anteriores se necessário
