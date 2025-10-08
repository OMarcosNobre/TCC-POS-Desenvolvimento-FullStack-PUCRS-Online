# 🌍 Guia de Mudanças Climáticas e Saúde
## Single Page Application (SPA) - Vue.js 3

[![Vue.js](https://img.shields.io/badge/Vue.js-3.5.21-green.svg)](https://vuejs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.1.5-blue.svg)](https://vitejs.dev/)
[![Design System GOV.BR](https://img.shields.io/badge/Design%20System-GOV.BR-orange.svg)](https://www.gov.br/ds/)

Este projeto é um **Single Page Application (SPA)** desenvolvido com **Vue.js 3**, criado para servir como um guia interativo e acessível sobre a relação entre mudanças climáticas e saúde. A aplicação apresenta conteúdo estruturado em **5 níveis hierárquicos** com navegação intuitiva e funcionalidades avançadas de performance e acessibilidade.

---

## ✨ Funcionalidades Principais

### 🎯 **Navegação Hierárquica**
- **5 níveis de conteúdo:** Capa → Capítulo → Seção → Ponto → Detalhe
- **Menu lateral dinâmico** com estrutura expandível
- **Breadcrumbs** para navegação contextual
- **Roteamento dinâmico** baseado em dados JSON

### 🔍 **Sistema de Busca**
- Busca em tempo real em todo o conteúdo
- Filtros por categoria e tipo de conteúdo
- Resultados organizados por relevância

### ♿ **Acessibilidade Completa**
- **Skip Link dinâmico** (criado via Vue após carregamento)
- **Navegação por teclado** totalmente funcional
- **Tema de alto contraste** para melhor legibilidade
- **WCAG 2.1 compliant** com Design System GOV.BR

### ⚡ **Performance Otimizada**
- **Cache avançado** em memória para dados
- **Lazy loading** de imagens e componentes
- **Build otimizado** com Vite e code splitting
- **Tela de carregamento** profissional

### 🎨 **Design System Oficial**
- **Componentes GOV.BR** para consistência visual
- **Tipografia oficial** (Rawline + Raleway)
- **Ícones FontAwesome** integrados
- **Layout responsivo** para todos os dispositivos

---

## 🛠️ Stack Tecnológica

### **Frontend Framework**
- **[Vue.js 3](https://vuejs.org/)** - Framework principal com Composition API
- **[Vue Router 4](https://router.vuejs.org/)** - Roteamento cliente-side
- **[Vite](https://vitejs.dev/)** - Build tool e dev server

### **Design & UI**
- **[@govbr-ds/core](https://www.gov.br/ds/)** - Design System oficial
- **[FontAwesome](https://fontawesome.com/)** - Ícones
- **Rawline + Raleway** - Fontes oficiais

### **Performance & Otimização**
- **Cache Service** - Gerenciamento de cache em memória
- **Lazy Image Component** - Carregamento otimizado de imagens
- **Error Boundaries** - Tratamento de erros elegante

---

## 🚀 Como Executar o Projeto

### **Pré-requisitos**
- [Node.js](https://nodejs.org/) (versão 18.x ou superior)
- [NPM](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)

### **Instalação e Desenvolvimento**

```bash
# 1. Navegar para o diretório do projeto
cd mini-apps/vue-spa-guia-cima

# 2. Instalar dependências
npm install

# 3. Executar em modo desenvolvimento
npm run dev

# A aplicação estará disponível em http://localhost:5173
```

### **Build para Produção**

```bash
# Build otimizado para produção
npm run build

# Preview do build de produção
npm run preview
```

---

## 📂 Estrutura do Projeto

```
vue-spa-guia-cima/
├── 📄 public/                          # Assets estáticos
│   ├── 📊 data/                        # Dados JSON do guia
│   │   ├── guia-clima-base.json        # Conteúdo principal
│   │   └── exemplo-com-detalhes.json   # Exemplo com 5 níveis
│   └── 🖼️ images/                      # Imagens e logos
├── 🔧 src/
│   ├── 🎨 components/                  # Componentes Vue reutilizáveis
│   │   ├── AppLoader.vue              # Tela de carregamento
│   │   ├── SkipLink.vue               # Link de acessibilidade
│   │   ├── Header.vue                 # Cabeçalho com navegação
│   │   ├── Sidebar.vue                # Menu lateral hierárquico
│   │   ├── ContentRenderer.vue        # Renderizador de conteúdo
│   │   ├── Breadcrumb.vue             # Navegação contextual
│   │   ├── LazyImage.vue              # Imagens com lazy loading
│   │   └── ErrorBoundary.vue          # Tratamento de erros
│   ├── 🖥️ views/                       # Páginas/rotas da aplicação
│   │   ├── HomeView.vue               # Página inicial (Capa)
│   │   ├── CapituloView.vue           # Visualização de capítulos
│   │   ├── SecaoView.vue              # Visualização de seções
│   │   ├── PontoView.vue              # Visualização de pontos
│   │   ├── DetalheView.vue            # Visualização de detalhes
│   │   └── BuscaView.vue              # Sistema de busca
│   ├── ⚙️ services/                    # Serviços e lógica de negócio
│   │   ├── dataService.js             # Gerenciamento de dados
│   │   └── cacheService.js            # Sistema de cache
│   ├── 🛣️ router/                      # Configuração de rotas
│   │   └── index.js                   # Definição das rotas
│   ├── 🎨 assets/                      # Estilos e assets globais
│   │   └── styles.css                 # Estilos customizados
│   ├── App.vue                        # Componente raiz
│   └── main.js                        # Ponto de entrada
├── 📦 package.json                    # Dependências e scripts
└── ⚙️ vite.config.js                  # Configuração do Vite
```

---

## 📝 Como Adicionar Conteúdo

### **Processo TXT → JSON**

O conteúdo é gerenciado através de arquivos TXT que são convertidos para JSON:

```bash
# 1. Criar/editar arquivo TXT em scripts/entra-txt/
cd mini-apps/scripts/entra-txt/

# 2. Executar conversão
node ../convert-to-new-format.js

# 3. Copiar JSON gerado para a aplicação
cp sai-json/guia-clima-base.json ../vue-spa-guia-cima/public/data/
```

### **Formato TXT Suportado**

```txt
[Capa]
Titulo: Guia de Mudanças Climáticas
Texto: Bem-vindo ao guia...

[Capitulo]
Id: cap-1
Titulo: Introdução
Icone: fas fa-book

[Secao]
Id: cap-1-1
Titulo: Impactos na Saúde

[Ponto]
Id: cap-1-1-1
Titulo: Calor Extremo

[Detalhe]
Id: cap-1-1-1-1
Titulo: Protocolo de Atendimento
```

**📚 Documentação completa:** [FORMATO-TXT-GUIA.md](../scripts/FORMATO-TXT-GUIA.md)

---

## 🔧 Desenvolvimento

### **Comandos Disponíveis**

```bash
# Desenvolvimento com hot-reload
npm run dev

# Build para produção
npm run build

# Preview do build de produção
npm run preview

# Limpar cache (se necessário)
npm run clean
```

### **Estrutura de Componentes**

```vue
<template>
  <!-- Estrutura semântica com acessibilidade -->
</template>

<script setup>
// Composition API com script setup
import { ref, computed } from 'vue'
</script>

<style scoped>
/* Estilos específicos do componente */
</style>
```

### **Convenções Adotadas**

- **PascalCase** para nomes de componentes
- **camelCase** para métodos e variáveis
- **Composition API** como padrão
- **Script setup** syntax
- **CSS scoped** para estilos de componentes

---

## 🎯 Características Técnicas

### **Arquitetura**
- **SPA (Single Page Application)** com roteamento cliente
- **Hierarquia de 5 níveis** para organização de conteúdo
- **Sistema de cache** avançado para performance
- **Error boundaries** para tratamento elegante de erros

### **Performance**
- **Lazy loading** de imagens e componentes
- **Code splitting** automático por rota
- **Cache em memória** para dados frequentes
- **Build otimizado** com tree-shaking

### **Acessibilidade**
- **Skip link dinâmico** (não aparece durante carregamento)
- **Navegação por teclado** completa
- **Design System GOV.BR** com padrões de acessibilidade
- **Contraste adequado** e tamanhos de fonte

---

## 📚 Documentação Relacionada

- **[📖 Arquitetura Completa](../documentação/ARQUITETURA-COMPLETA.md)** - Documentação técnica detalhada
- **[🔧 Formato TXT](../scripts/FORMATO-TXT-GUIA.md)** - Especificação do formato de conteúdo
- **[🎯 Melhorias Implementadas](./MELHORIAS-IMPLEMENTADAS.md)** - Histórico de melhorias
- **[🏗️ Nova Estrutura](./NOVA_ESTRUTURA.md)** - Documentação da hierarquia

---

## 🤝 Contribuição

1. **Fork** o projeto
2. Crie uma **branch** para sua feature (`git checkout -b feature/AmazingFeature`)
3. **Commit** suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. **Push** para a branch (`git push origin feature/AmazingFeature`)
5. Abra um **Pull Request**

---

## 📄 Licença

Este projeto é desenvolvido para o **Ministério da Saúde** e segue as diretrizes do **Governo Federal Brasileiro**.

---

## 👥 Desenvolvido por

**Equipe de Desenvolvimento**  
Ministério da Saúde - Governo Federal

*"Tecnologia a serviço da saúde pública e do meio ambiente"* 🌱

---

**Última atualização:** 08/10/2025  
**Versão:** 1.0.0
