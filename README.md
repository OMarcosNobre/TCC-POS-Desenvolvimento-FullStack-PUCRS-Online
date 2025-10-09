# Guia de Mudanças Climáticas - Vue SPA

Uma aplicação Vue.js Single Page Application (SPA) desenvolvida para o Ministério da Saúde, apresentando o Guia de Mudanças Climáticas e seus impactos na saúde pública.

## 🚀 Funcionalidades Implementadas

### ✅ Fase 1 - Estrutura Base
- [x] **Arquitetura Vue 3 + Vite**
- [x] **Design System GOV.BR** integrado
- [x] **Roteamento** com Vue Router
- [x] **Estrutura de dados JSON** para conteúdo dinâmico
- [x] **Componentes reutilizáveis** (Sidebar, CardNavegacao)
- [x] **Layout responsivo** com GOV.BR DS

### ✅ Fase 2 - SEO e Performance
- [x] **Meta Tags Dinâmicas** (Open Graph, Twitter Cards)
- [x] **Sitemap Automático** baseado na estrutura do guia
- [x] **Otimizações de Performance Avançadas**
- [x] **Monitoramento de Core Web Vitals**

### ✅ Fase 3 - Funcionalidades Avançadas
- [x] **Sistema de Configuração** centralizado
- [x] **Serviços especializados** (Config, Meta, Sitemap, Performance)
- [x] **Composables Vue** para reutilização de lógica
- [x] **Gerenciador de Sitemap** com interface visual

## 🛠️ Tecnologias Utilizadas

- **Vue 3** - Framework principal
- **Vite** - Build tool e dev server
- **Vue Router 4** - Roteamento
- **GOV.BR Design System** - Componentes e estilos
- **Font Awesome** - Ícones
- **Rawline & Raleway** - Fontes

## 📁 Estrutura do Projeto

```
src/
├── components/          # Componentes Vue reutilizáveis
│   ├── Sidebar.vue     # Navegação lateral
│   ├── CardNavegacao.vue # Cards de navegação
│   └── SitemapManager.vue # Gerenciador de sitemap
├── composables/        # Composables Vue
│   └── useMetaTags.js  # Gerenciamento de meta tags
├── services/           # Serviços da aplicação
│   ├── configService.js # Configuração do site
│   ├── dataService.js  # Carregamento de dados
│   ├── metaService.js  # Meta tags dinâmicas
│   ├── sitemapService.js # Geração de sitemap
│   └── performanceService.js # Otimizações de performance
├── views/              # Páginas/views
│   └── HomeView.vue    # Página inicial
├── assets/             # Recursos estáticos
│   └── styles.css      # Estilos customizados
└── router/             # Configuração de rotas
    └── index.js
```

## 🎯 Funcionalidades Detalhadas

### Meta Tags Dinâmicas
- **Open Graph** para redes sociais
- **Twitter Cards** para Twitter
- **Meta tags básicas** (title, description, keywords)
- **Canonical URLs** automáticas
- **Atualização dinâmica** por página

### Sitemap Automático
- **Geração automática** baseada na estrutura JSON
- **Formato XML** padrão para SEO
- **Formato TXT** para simplicidade
- **Estatísticas** de URLs incluídas
- **Interface visual** para gerenciamento

### Otimizações de Performance
- **Monitoramento** de Core Web Vitals (LCP, FCP, CLS)
- **Lazy loading** de imagens
- **Prefetching** de recursos críticos
- **Otimização de fontes**
- **Relatórios** de performance
- **Recomendações** automáticas

### Sistema de Configuração
- **Configuração centralizada** em JSON
- **SEO configurável** (título, descrição, analytics)
- **Branding** (logo, favicon)
- **URLs base** para sitemap e meta tags

## 🚀 Como Executar

### Desenvolvimento
```bash
cd mini-apps/vue-spa-guia-cima
npm install
npm run dev
```

### Build para Produção
```bash
npm run build
```

### Preview do Build
```bash
npm run preview
```

## 📊 SEO e Performance

### Meta Tags Implementadas
- `<title>` dinâmico por página
- `<meta name="description">`
- `<meta name="keywords">`
- Open Graph (`og:title`, `og:description`, `og:image`, etc.)
- Twitter Cards (`twitter:card`, `twitter:title`, etc.)
- Canonical URLs

### Métricas de Performance Monitoradas
- **LCP (Largest Contentful Paint)**
- **FCP (First Contentful Paint)**
- **CLS (Cumulative Layout Shift)**
- **Page Load Time**
- **Resource Timing**

## 🔧 Configuração

### Arquivo de Configuração
Edite `public/data/guia-clima-base.json` para personalizar:

```json
{
  "site": {
    "nome": "Nome do Site",
    "descricao": "Descrição do site",
    "url": "https://seusite.gov.br"
  },
  "seo": {
    "titulo": "Título SEO",
    "descricao": "Descrição SEO",
    "keywords": "palavras,chave,separadas,por,vírgula",
    "ogImage": "/images/imagem-og.jpg",
    "twitterCard": "summary_large_image",
    "twitterSite": "@seuperfil"
  }
}
```

### Gerenciamento de Sitemap
Acesse o componente `SitemapManager` para:
- Gerar sitemap automaticamente
- Baixar arquivos XML/TXT
- Visualizar estatísticas
- Forçar atualização

## 📈 Próximos Passos

### Melhorias Planejadas
- [ ] **PWA (Progressive Web App)**
- [ ] **Multi-idioma** (i18n)
- [ ] **Temas** (claro/escuro)
- [ ] **Exportação** de conteúdo (PDF, CSV)
- [ ] **Busca** interna
- [ ] **Cache** avançado com Service Worker
- [ ] **Analytics** integrado
- [ ] **Acessibilidade** aprimorada

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

## 👥 Autores

- **Equipe de Desenvolvimento** - Ministério da Saúde

## 🙏 Agradecimentos

- **GOV.BR** pelo Design System
- **Vue.js** pela excelente framework
- **Comunidade open source** pelas ferramentas utilizadas

---

**Desenvolvido com ❤️ para o SUS e a saúde pública brasileira**
