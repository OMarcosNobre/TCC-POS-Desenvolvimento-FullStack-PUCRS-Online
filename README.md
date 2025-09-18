# Guia de Mudanças Climáticas e Saúde (Vue.js SPA)

Este projeto é um Single Page Application (SPA) desenvolvido com Vue.js 3, criado para servir como um guia interativo sobre a relação entre mudanças climáticas e saúde. A aplicação é totalmente responsiva e apresenta os dados de forma estruturada em capítulos, seções e pontos, além de contar com funcionalidades de busca e um tema de alto contraste para acessibilidade.

O projeto utiliza o **Design System do Governo Federal (`@govbr-ds/core`)** para garantir consistência visual com outras plataformas governamentais.

## ✨ Funcionalidades

-   **Navegação Estruturada:** Conteúdo organizado em Capítulos, Seções e Pontos.
-   **Busca de Conteúdo:** Mecanismo de busca para encontrar informações rapidamente em todo o guia.
-   **Roteamento Dinâmico:** As páginas são geradas dinamicamente com base nos dados de um arquivo JSON.
-   **Acessibilidade:** Tema de alto contraste para melhorar a legibilidade.
-   **Responsividade:** Layout adaptado para funcionar em desktops, tablets e dispositivos móveis.
-   **Integração com Design System GOV.BR:** Utiliza componentes e estilos do design system oficial do governo brasileiro.

## 🛠️ Tecnologias Utilizadas

-   **[Vue.js 3](https://vuejs.org/):** Framework principal para a construção da interface.
-   **[Vite](https://vitejs.dev/):** Ferramenta de build e servidor de desenvolvimento.
-   **[Vue Router](https://router.vuejs.org/):** Para o gerenciamento das rotas da aplicação.
-   **[@govbr-ds/core](https://www.gov.br/ds/):** Design System do Governo Federal para componentes de UI.

## 🚀 Como Executar o Projeto

Siga os passos abaixo para configurar e executar o projeto em seu ambiente local.

### Pré-requisitos

-   [Node.js](https://nodejs.org/en/) (versão 18.x ou superior)
-   Um gerenciador de pacotes como [NPM](https://www.npmjs.com/) ou [Yarn](https://yarnpkg.com/)

### Instalação

1.  Clone o repositório para sua máquina local:
    ```sh
    git clone https://gitlab.com/omarcosnobre/guia-mudancas-climaticas-datasus.git
    ```

2.  Navegue até o diretório do projeto:
    ```sh
    cd guia-mudancas-climaticas-datasus
    ```

3.  Instale as dependências do projeto:
    ```sh
    npm install
    ```

### Executando em Modo de Desenvolvimento

Para iniciar o servidor de desenvolvimento com Hot-Reload (recarregamento automático ao salvar alterações), execute:

```sh
npm run dev
```

A aplicação estará disponível em `http://localhost:5173` (ou em outra porta, se a 5173 estiver em uso).

### Compilando para Produção

Para gerar a versão final e otimizada do projeto para deploy, execute:

```sh
npm run build
```

Os arquivos compilados serão gerados no diretório `dist/`.

## 📂 Estrutura do Projeto

```
/
├── public/               # Arquivos estáticos (imagens, JSON de dados)
├── src/
│   ├── assets/           # Arquivos de CSS e outros assets
│   ├── components/       # Componentes Vue reutilizáveis (Header, Footer, etc.)
│   ├── router/           # Configuração do Vue Router
│   ├── services/         # Lógica para buscar e processar dados
│   └── views/            # Componentes de página (Home, Capitulo, etc.)
├── package.json          # Dependências e scripts do projeto
└── vite.config.js        # Configuração do Vite
```