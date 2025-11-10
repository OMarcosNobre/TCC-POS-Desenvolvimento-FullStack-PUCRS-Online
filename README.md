
# TCC de Pós-graduação PUCRS (Desenvolvimento Full Stack)

Autor: Marcos Paulo Rodrigues Nobre

---

## Introdução

Antes de apresentar o projeto prático propriamente dito, acredito ser importante explicar resumidamente o contexto.

Estando imerso no curso de Pós-graduação em Desenvolvimento Full Stack da PUCRS e em meu trabalho como líder de produtos digitais UX/UI no DataSUS/MS, me deparei com o desafio de melhorar o processo de criação, desenvolvimento e publicação dos chamados MiniApps ou Mini-Sites — muito utilizados para disseminação de conteúdos educacionais, formativos e informativos no âmbito da saúde pública.

Diante disso, percebi a oportunidade de aplicar os conhecimentos adquiridos na pós-graduação da PUCRS, em conjunto com minha longa experiência como designer de produtos digitais, para criar uma ferramenta que atendesse a esse desafio, bem como às demandas de diversos setores da instituição, no que diz respeito à necessidade de criação, desenvolvimento e publicação digital de conteúdos educacionais fundamentais para a garantia da saúde dos brasileiros.

Dito isso, abaixo disponibilizo toda a documentação necessária ao uso da ferramenta desenvolvida.

---

# Framework para criação de Mini-Sites

## 📋 Visão Geral

O **Framework de Mini-Sites do DATASUS** é uma solução completa e inovadora para criação rápida de sites e aplicativos institucionais, desenvolvida especificamente para atender às necessidades do Ministério da Saúde. Este framework combina tecnologia moderna com processos simplificados para entregar soluções web de alta qualidade em tempo recorde.

### 🎯 Qual é o objetivo?

O objetivo é dar autonomia para as equipes de conteúdo, reduzir custos, acelerar a publicação de informações e garantir consistência visual e de acessibilidade em todos os sites gerados, utilizando o Design System do GOV.BR.

---

## ✨ A Solução Integrada: Da Cocriação ao PWA

O Framework é um **pipeline completo** que une metodologia de conteúdo à automação de *build*.

```
      Cocriação do conteúdo               ->      Conversão do conteúdo       ->        Renderização do conteúdo      ->      Publicação do mini-site            
    Estruturação do documento txt e        |      Converte Txt para json       |          Build para publicação        |    
Organização das imagens na pasta /images   |                                                                           |                        
              Oficina                      |                                Framework                                  |           Hospedagem             
```

---

## 🛠️ Tecnologias e Funcionalidades

### 🛠️ Tecnologias Utilizadas

- **Frontend**: Vue 3, Vite
- **Pipeline de Conteúdo**: Node.js
- **Design System**: @govbr-ds/core
- **Roteamento**: Vue Router

### ✨ Funcionalidades Principais

- **Gestão de Conteúdo Desacoplada**: Todo o conteúdo do site é gerenciado em um único arquivo `.txt`.
- **Pipeline Automatizado**: Um script Node.js converte o arquivo `.txt` em uma estrutura `JSON` que alimenta o site.
- **Motor em Vue.js**: Uma aplicação Vue 3 moderna e performática renderiza o conteúdo dinamicamente.
- **Padrão GOV.BR**: Integração nativa com o Design System oficial do Governo Federal.
- **Roteamento Dinâmico**: As páginas e URLs são criadas automaticamente com base na estrutura do conteúdo.
- **Busca Integrada**: Funcionalidade de busca em todo o conteúdo do site.
- **Progressive Web App (PWA)**: O site pode ser "instalado" em dispositivos móveis e funcionar offline.
- **SEO Otimizado**: Geração automática de meta tags para melhor posicionamento em buscadores.

## 📐 Arquitetura visual do framework

```
    ARQUIVO DE TEXTO            SCRIPT DE CONVERSÃO                 ARQUIVO JSON                  APLICAÇÃO VUE.JS          SITE ESTÁTICO
(datatxt/guia-base.txt)   ->  (script-txt-to-json.js)   ->  (public/data/conteudo-app.json)   ->      (src/*)         ->      (dist/)
         ↑                              ↑                               ↑                                ↑                       ↑
    1. Conteúdo                   2. Conversão                         3. Dados                     4. Renderização            5. Deploy
      (Redator)                     (Node.js)                      (API Estática)                     (Navegador)            (Servidor Web)
  Oficina de Cocriação    |                                          Framework de mini-sites                                                  | 
```

---

## 💡 Vantagens e Benefícios

### 🚀 Eficiência Operacional

**Diminuição drástica de tempo e custos:**
- **Criação de novos sites**: De meses para dias ou horas
- **Redução de custos**: Elimina necessidade de desenvolvimento customizado para cada projeto
- **Reutilização**: Componentes prontos e testados
- **Manutenção centralizada**: Atualizações no framework beneficiam todos os projetos

### 🎨 Experiência do Usuário

**Padronização e qualidade garantida:**
- **Design System GOV.BR**: Segue padrões oficiais do governo federal do Brasil
- **Acessibilidade**: Componentes otimizados para todos os usuários
- **Responsividade**: Funciona perfeitamente em todos os dispositivos
- **Performance**: Carregamento rápido e experiência fluída

**Benefícios para o cidadão:**
- Interface familiar e consistente
- Navegação intuitiva
- Conteúdo acessível para pessoas com deficiência
- Experiência mobile nativa

### 📊 Padronização e Boas Práticas

**Base sólida no dsgov.br:**
- **Identidade visual**: Alinhada com padrões governamentais
- **Componentes testados**: Validados em produção
- **SEO otimizado**: Configurações automáticas para busca
- **PWA**: Funcionalidades de aplicativo nativo para a maioria dos dispositivos

**Garantias de qualidade:**
- Código revisado e auditado
- Segurança implementada
- Performance monitorada
- Acessibilidade validada

### 🔧 Flexibilidade para o DATASUS

**Adaptação às necessidades específicas:**
- **Conteúdo hierárquico**: Estrutura em capítulos, seções, pontos e detalhes
- **Múltiplos formatos**: Texto, imagens, listas, galerias, links, citações
- **Branding customizável**: Logos, cores e identidade visual
- **Integrações**: Analytics, Google Tag Manager, sitemaps automáticos

---

## 🎯 Casos de Uso Ideais para o DATASUS

### 📚 Guias e Manuais

- Guias de procedimentos médicos
- Manuais técnicos para profissionais
- Protocolos de atendimento
- Orientações para a população

### 🏥 Educação em Saúde

- Materiais educativos para pacientes
- Informações sobre prevenção de doenças
- Campanhas de vacinação
- Orientações nutricionais

### 🔬 Conteúdo Técnico

- Pesquisas e estudos
- Dados epidemiológicos
- Informações sobre medicamentos
- Procedimentos laboratoriais

### 📊 Dados e Estatísticas

- Painéis informativos
- Dados de saúde pública
- Indicadores epidemiológicos
- Relatórios anuais

---

## 💰 Impacto Operacional

### Redução de Custos Estimada

**Desenvolvimento Tradicional:**

- Oficina de Design Sprint: 1 semana
- Planejamento negocial e estratégico: 4 semanas
- Design, testes e avaliação para o produto final: 4 - 9 semanas
- Desenvolvimento com a fábrica e homologação para Publicação: 4 - 8 semanas
- **Total por projeto: Em média 17 semanas, fora os custos financeiros**

**Com o Framework:**

- Oficina para estruturação do conteúdo e levantamento de oportunidades: 2 a 3 dias
- Sprint de configuração e deploy para hologação: 1/2 semana
- Homologação final pelo time solicitante: 1 semana
- Sprint para Publicação do mini-site: 1/2 semana
- **Total por projeto: Em média 3 semanas, tendo apenas o custo financeiro de uma sprint da fábrica**

**Economia por projeto: Em média 15 semanas (82% de redução do tempo) fora os custos financeiros**

### Escalabilidade e ROI

**Para 10 projetos/ano:**

- Economia direta: 150 semanas, fora o custo financeiro
- Manutenção centralizada: Economia adicional de 80%
- Padronização: Redução de treinamento e suporte
- Qualidade: Menos retrabalho e correções

---

## 🚀 Começando (Para Desenvolvedores)

Siga os passos abaixo para configurar e executar o projeto localmente.

### Pré-requisitos

- [Node.js](https://nodejs.org/) (versão 18 ou superior)
- [NPM](https://www.npmjs.com/)

### Instalação

1.  Clone o repositório para a sua máquina local:
    ```bash
    git clone <url-do-repositorio> nome-do-seu-projeto
    ```

2.  Navegue até o diretório do projeto:
    ```bash
    cd nome-do-seu-projeto
    ```

3.  Instale as dependências do projeto:
    ```bash
    npm install
    ```

4.  Atualize o documento txt base de conteúdo do projeto e as imagens:
    ```
    .
    ├── /datatxt/             # ⬅️ FONTE DO CONTEÚDO! Edite ou troque o arquivo .txt aqui.
    ├── /public/
    │   ├── /images/          # ⬅️ COLOQUE AS IMAGENS AQUI!
    │   └── /data/
    │       └── conteudo-app.json # ⚠️ Arquivo gerado automaticamente. Não edite.
    ...
    ```

### ⚙️ Uso

- **Desenvolvimento Local**

    Para iniciar o servidor de desenvolvimento com hot-reload, execute:

    ```
    npm run dev
    ```

    Este comando fará duas coisas:
    1.  Executará o script `build:content` para converter o arquivo `.txt` mais recente da pasta `/datatxt` em `/public/data/conteudo-app.json`.
    2.  Iniciará o servidor do Vite, geralmente na porta `http://localhost:5173`.

- **Build para Produção**

    Para gerar a versão final e otimizada do site para publicação, execute:

    ```
    npm run build
    ```

    Os arquivos estáticos serão gerados na pasta `/dist`, prontos para serem hospedados em qualquer servidor web.

### 🧪 Testes e Validação de Conteúdo

    O sistema de testes deste projeto é focado em garantir a robustez e a integridade da nossa pipeline de dados, que é o processo de validação e conversão do arquivo de texto (`.txt`) para o formato JSON que a aplicação consome.

    Isso garante que modificações no conteúdo ou nas regras de validação sejam verificadas automaticamente, prevenindo a introdução de erros que poderiam quebrar a aplicação em produção.

#### Tecnologias Utilizadas

    *   **[Jest](https://jestjs.io/):** Framework de testes para JavaScript.
    *   **[Babel](https://babeljs.io/):** Utilizado através do `babel-jest` para permitir o uso de sintaxe moderna de JavaScript (ES Modules) nos testes.

#### Como Executar os Testes

    Use os seguintes scripts do `npm` para rodar os testes:

*  **Rodar todos os testes uma vez:**
    ```
    npm test
    ```

*  **Rodar os testes em modo "watch" (executa novamente a cada alteração):**
    ```
    npm run test:watch
    ```

*  **Rodar os testes e gerar um relatório de cobertura:**
    ```
    npm run test:coverage
    ```
    Isso criará uma pasta `coverage/` com um relatório detalhado em HTML, mostrando quais partes do código estão cobertas pelos testes.

## 🛠️ Ferramentas e Componentes Internos

### 📦 Componentes Prontos para Uso

**Navegação e Layout:**

    - `Header` - Cabeçalho com logo e navegação
    - `Footer` - Rodapé institucional
    - `Sidebar` - Menu lateral de navegação
    - `Breadcrumb` - Navegação hierárquica
    - `CardNavegacao` - Cards de acesso rápido

**Conteúdo e Mídia:**

- `ContentRenderer` - Renderizador de conteúdo estruturado
- `ImageGallery` - Galerias de imagens responsivas
- `LazyImage` - Imagens com carregamento otimizado
- `BannerDinamico` - Banners promocionais

**Experiência do Usuário:**

- `AppLoader` - Indicadores de carregamento
- `LoadingSpinner` - Spinners de progresso
- `SkeletonLoader` - Placeholders durante carregamento
- `CookieConsent` - Gerenciamento de cookies

**Acessibilidade e Erros:**

- `SkipLink` - Links de acesso rápido para leitores de tela
- `ErrorBoundary` - Tratamento elegante de erros

### 🔧 Serviços Automatizados

**Performance e Otimização:**

- `cacheService` - Cache inteligente de conteúdo
- `performanceService` - Monitoramento de performance
- `pwaService` - Funcionalidades de Progressive Web App

**SEO e Analytics:**

- `analyticsService` - Integração com Google Analytics
- `metaService` - Geração automática de meta tags
- `sitemapService` - Sitemaps dinâmicos baseados no conteúdo

**Dados e Configuração:**

- `dataService` - Gerenciamento de conteúdo estruturado
- `configService` - Configurações centralizadas

---

## 📁 Estrutura do Projeto

```
.
├── /datatxt/             # ⬅️ FONTE DO CONTEÚDO! Edite os arquivos .txt aqui.
├── /public/
│   ├── /images/          # ⬅️ COLOQUE AS IMAGENS AQUI!
│   └── /data/
│       └── conteudo-app.json # ⚠️ Arquivo gerado automaticamente. Não edite.
├── /script-txt-to-json/  # Script Node.js que faz a conversão TXT -> JSON.
├── /src/                 # Código-fonte da aplicação Vue.js (o "motor").
│   ├── /components/      # Componentes reutilizáveis (Header, Footer, Cards).
│   ├── /router/          # Configuração das rotas dinâmicas.
│   ├── /services/        # Lógica de negócio (acesso a dados, config).
│   ├── /views/           # "Templates" das páginas (Home, Capítulo, etc.).
│   └── App.vue           # Componente raiz da aplicação.
├── .gitignore            # Arquivos ignorados pelo Git.
├── index.html            # Ponto de entrada da aplicação.
├── package.json          # Dependências e scripts do projeto.
└── README.md             # Esta documentação.
```

#### Estrutura dos Testes

Os arquivos de teste estão localizados na pasta `/tests` e são divididos em duas categorias:

1. **Testes Unitários (`/tests/unit`)**
    - **Propósito:** Testam as menores unidades de lógica do sistema de forma isolada.
    - `txt-validator.test.js`: Testa a classe `TxtValidator`. Garante que ela é capaz de identificar corretamente arquivos `.txt` válidos e inválidos de acordo com as regras de negócio (blocos obrigatórios, hierarquia, etc.).
    - `txt-converter.test.js`: Testa a lógica de conversão de `.txt` para JSON. Atualmente, utiliza um "mock" (uma simulação) para verificar os conceitos fundamentais da transformação dos dados.

2. **Testes de Integração (`/tests/integration`)**
    - **Propósito:** Testam como as diferentes unidades do sistema funcionam em conjunto.
    - `pipeline.test.js`: **Este é o teste mais importante do projeto.** Ele simula o pipeline de dados de ponta a ponta: cria arquivos `.txt` (válidos e inválidos), executa o validador real sobre eles e confere se os erros e estatísticas gerados são exatamente os esperados. Ele garante que o processo como um todo é coeso e funcional.

#### Escrevendo Novos Testes

Ao realizar manutenções ou adicionar funcionalidades, siga estas diretrizes:

- **Nova regra de validação?** Se você adicionar uma nova regra em `scripts/validate-txt.js` (por exemplo, um novo campo obrigatório), adicione um novo teste em `tests/unit/txt-validator.test.js` para validar essa regra especificamente. Atualize também os dados de teste em `tests/integration/pipeline.test.js` para refletir a mudança.
- **Mudança na estrutura do JSON?** Se a forma como o JSON é gerado mudar, os testes em `tests/unit/txt-converter.test.js` devem ser atualizados.

---

## ✍️ Como Gerenciar o Conteúdo (Para Conteudistas)

Esta é a parte mais importante do framework. **Você não precisa editar código Vue para alterar o conteúdo do site.**

1.  **Abra a pasta `/datatxt`**: Esta pasta contém os arquivos-fonte de conteúdo.
2.  **Edite o arquivo `.txt`**: Crie ou edite um arquivo de texto (ex: `guia-base.txt`). A estrutura do conteúdo é definida por uma sintaxe simples, utilizando tags como:
    - `[Site]`, `[Branding]`, `[SEO]`: Para configurações gerais do site.
    - `[Capa]`: Para o conteúdo da página inicial.
    - `[Capitulo]`, `[Secao]`, `[Ponto]` e `[Detalhe]`: Para definir a hierarquia da navegação.
    - `Titulo:`, `Texto:`, `Imagem:`, `[Galeria]`, `TituloLista:`: Para adicionar os blocos de conteúdo dentro de cada seção.
3.  **Execute `npm run dev`**: Ao iniciar o servidor, o sistema automaticamente pegará o arquivo `.txt` mais recente, o converterá para JSON e o seu site será exibido com o novo conteúdo.

> **Nota**: O arquivo `public/data/conteudo-app.json` é gerado automaticamente. Não o edite diretamente, pois suas alterações serão sobrescritas na próxima vez que o build for executado.

## Guia de Componentes e Variáveis

O sistema funciona lendo o arquivo de texto linha por linha e transformando-o em uma estrutura organizada (JSON). A lógica é baseada em **blocos** e **propriedades**.

### 1. Blocos de Configuração Global

Estes blocos devem aparecer no início do arquivo e definem configurações para o site inteiro.

#### `[Site]`
Configurações gerais do site.
- `Nome`: O nome do site que aparece em locais como o logo.
- `Descricao`: Descrição geral do site.
- `Url`: O endereço final do site (URL canônica).

**Exemplo:**
```
[Site]
Nome: Meu SUS Digital
Descricao: Guia de Animais Peçonhentos...
Url: https://guiadoclima.saude.gov.br/
```

#### `[Branding]`
Define os arquivos de imagem da marca.
- `Logo`: Caminho para a logo principal.
- `LogoContraste`: Caminho para a logo usada no modo de alto contraste.
- `Favicon`: Caminho para o ícone que aparece na aba do navegador.
- `OgImage`: Caminho para a imagem padrão para compartilhamento em redes sociais.

**Exemplo:**
```
[Branding]
Logo: /images/logo-msd.svg
LogoContraste: /images/logo-msd-contraste.svg
Favicon: /images/favicon.png
```

#### `[SEO]`
Configurações para otimização de buscadores (Google, etc.).
- `Titulo`: O título que aparece nos resultados de busca.
- `Descricao`: A descrição que aparece nos resultados de busca.
- `AnalyticsId`: ID do Google Analytics (ex: `G-XXXXXXXXXX`).
- `GoogleTagManager`: ID do Google Tag Manager (ex: `GTM-XXXXXXX`).
- `Keywords`: Palavras-chave separadas por vírgula.

**Exemplo:**
```
[SEO]
Titulo: Guia de Animais Peçonhentos - Meu SUS Digital
Descricao: Guia para ajudar a identificar, prevenir e tratar acidentes...
Keywords: animais peconhentos, prevenção, cuidado, SUS
```

### 2. Blocos de Estrutura de Conteúdo

Estes blocos criam a hierarquia e a navegação do seu site.

#### `[Capa]`
Define o conteúdo da página inicial.
- `titulo`: (Opcional) Um título interno para a capa.
- Dentro dele, você pode adicionar qualquer um dos **Componentes de Conteúdo** listados na próxima seção.

#### `[Capitulo]`
Cria uma seção principal no site (um card na home e uma entrada no menu).
- `Id`: Um identificador único (ex: `cap-1`).
- `Titulo`: O título do capítulo.
- `Icone`: (Opcional) Uma classe de ícone do Font Awesome (ex: `fas fa-book-medical`).
- O `slug` (URL amigável) é gerado automaticamente a partir do título.

#### `[Secao]`
Cria uma sub-seção dentro de um `[Capitulo]`.
- `Id`, `Titulo`, `Icone`: Funcionam da mesma forma que no capítulo.

#### `[Ponto]`
Cria um sub-nível dentro de uma `[Secao]`.
- `Id`, `Titulo`, `Icone`: Funcionam da mesma forma.

#### `[Detalhe]`
Cria um nível final de conteúdo dentro de um `[Ponto]`.
- `Id`, `Titulo`, `Descricao`: Funcionam da mesma forma.

**Exemplo de Hierarquia:**
```
[Capitulo]
Id: cap-1
Titulo: Primeiros Socorros
Icone: fas fa-briefcase-medical
>> Aqui entra o conteúdo do capítulo...

  [Secao]
  Id: cap-1-1
  Titulo: O que fazer
  Icone: fas fa-question-circle
  >> Aqui entra o conteúdo da seção...

    [Ponto]
    Id: cap-1-1-1
    Titulo: Picada de Cobra
    Icone: fas fa-snake
    >> Aqui entra o conteúdo do ponto...

      [Detalhe]
      Id: cap-1-1-1-1
      Titulo: Soro Antiofídico
      Descricao: Informações sobre o tratamento.
      >> Aqui entra o conteúdo do detalhe...
```

### 3. Componentes de Conteúdo (Blocos Visuais)

Estes são os blocos que você adiciona **dentro** dos blocos de estrutura (`[Capa]`, `[Capitulo]`, etc.) para construir a página.

#### Texto
Para parágrafos de texto.
- `Texto:`: Inicia um bloco de texto. O texto na mesma linha de `Texto:` é o primeiro parágrafo. Cada nova linha abaixo dele se torna um novo parágrafo.                                                               

**Tags HTML Permitidas:**                                      
Você pode usar tags HTML simples para formatar o texto:        
- `<b>texto</b>`: Deixa o texto em **negrito**.                
- `<i>texto</i>`: Deixa o texto em *itálico*.                  
- `<h4>texto</h4>`: Cria um subtítulo dentro do corpo do texto.

**Exemplo:**
```
Texto: Este é o primeiro parágrafo, definido na mesma linha.                  
- Este é o segundo parágrafo, em uma nova linha.                                
- Este é o terceiro, que opcionalmente pode começar com '-'.
- <h4>Este é um subtítulo</h4>
- Este parágrafo vem depois do subtítulo e pode conter texto em <b>negrito</b> e <i>itálico</i>.
```

#### Imagem
Para uma única imagem.
- `Imagem:`: O caminho para o arquivo da imagem (ex: `/images/cobra.png`).
- `Alt:`: **(Obrigatório para acessibilidade)** O texto alternativo que descreve a imagem.
- `DescricaoImagem:`: (Opcional) Uma legenda ou descrição que aparece abaixo da imagem.
- `FonteImagem:`: (Opcional) A fonte ou crédito da imagem.

**Exemplo:**
```
Imagem: /images/jararaca.png
Alt: Foto de uma cobra Jararaca enrolada.
DescricaoImagem: A Jararaca é comum na região Sudeste.
FonteImagem: Instituto Butantan
```

#### Galeria de Imagens
Para um grupo de imagens.
- `[Galeria]`: Inicia o bloco da galeria.
- `DescricaoGaleria:`: (Opcional) Uma legenda para a galeria inteira.
- `FonteGaleria:`: (Opcional) A fonte para a galeria inteira.
- Dentro do bloco, adicione múltiplos blocos de `Imagem` como descrito acima.

**Exemplo:**
```
[Galeria]
DescricaoGaleria: Aparelhos inoculadores de diferentes animais.
  Imagem: /images/Presa.png
  Alt: Presas de uma cobra.

  Imagem: /images/Telson.png
  Alt: Telson (ferrão) de um escorpião.
```

#### Lista
Para listas com marcadores (bullets).
- `TituloLista:`: (Opcional) Um título para a sua lista.
- `Lista:`: Inicia a lista. Os itens devem começar com um hífen `-`.

**Exemplo com título:**
```
TituloLista: O que NÃO fazer:
Lista:
- Não fazer torniquete.
- Não cortar o local.
- Não chupar o veneno.
```
**Exemplo sem título:**
```
Lista:
- Item 1
- Item 2
```

#### Quadro de Destaque
Um card colorido para destacar informações importantes.
- `TituloQuadro:`: O título do quadro.
- `IconeQuadro:`: (Opcional) Ícone para o quadro.
- `TextoQuadro:`: (Opcional) Um texto dentro do quadro.
- `ListaQuadro:`: (Opcional) Uma lista dentro do quadro.
- `AltQuadro:`: (Opcional) Texto acessível para descrever o quadro.
- `FonteQuadro:`: (Opcional) Adição de fonte ao quadro.

**Exemplo:**
```
TituloQuadro: Cuidado com as crianças!
IconeQuadro: fas fa-exclamation-triangle
TextoQuadro: Mantenha as crianças longe de áreas de risco.
ListaQuadro:
- Verifique sapatos antes de calçar.
- Mantenha quintais limpos.
FonteQuadro:
- Verifique sapatos antes de calçar.
- Mantenha quintais limpos.
```

#### Citação
Para destacar um trecho de texto.
- `Aspas:`: O texto da citação.

**Exemplo:**
```
Aspas: "Todo acidente com animal peçonhento é uma emergência médica."
```

#### Link
Para criar um botão ou link destacado.
- `TituloLink:`: O texto que aparecerá no link/botão.
- `UrlLink:`: O endereço para onde o link aponta.

**Exemplo:**
```
TituloLink: Encontre o hospital mais próximo
UrlLink: /mapa-hospitais
```

### 4. Comentários no Código
Para adicionar notas ou comentários no seu arquivo `.txt` que **não** devem aparecer no site, use `>>` no início da linha.

- `>>`: Qualquer linha iniciada com `>>` será completamente ignorada pelo    sistema.

**Exemplo:**
```
[Capitulo]                                                                    
Titulo: Meu Capítulo                                                          
>> Nota para mim: Lembrar de revisar este texto antes de publicar.            
Texto: Conteúdo final que será exibido no site.
```

---

## 🧑‍🚀 Oficinas de Cocriação de Conteúdo

Para tornar a estruturação dos conteúdos do documento txt mais ágil e simples foi elaborada uma estratégia de oficina de cocriação.
Por meio dela os conteúdistas conseguirão se apropriar da ferramenta em grupo, além disso, essa estratégia permite formar mais pessoas capacitadas a trabalhar com o framework.

### 🔄 Fluxo de Trabalho Proposto

#### Fase 1: Apresentação do Framework e Familiarização com a linguagem e componentes de estruturação do conteúdo (1 - 2 horas)
```
1 - Apresentação do Framework suas Vantagens e Benefícios e exemplos
2 - Apresentação do Guia de Componentes e Variáveis e exemplos
3 - Momento para dúvidas e discussões
```

#### Fase 2: Planejamento e Estruturação (3-6 horas)
```
1. Definição do escopo e objetivos
2. Mapeamento da estrutura de conteúdo
3. Identificação de tipos de mídia necessários
4. Definição da hierarquia (capítulos → seções → pontos → detalhes)
```

#### Fase 3: Criação do Conteúdo Base (4-8 horas)
```
1. Redação do conteúdo em formato TXT estruturado
2. Organização hierárquica usando tags específicas
3. Inclusão de metadados (SEO, branding, analytics)
4. Revisão e validação do conteúdo
```

**Exemplo de estrutura TXT:**
```
[Site]
Nome: Guia de Saúde Pública
URL: https://saude.gov.br/guia

[SEO]
Titulo: Guia Oficial de Saúde Pública
Descricao: Informações completas sobre saúde pública

[Capa]
Titulo: Bem-vindo ao Guia
Texto:
- Conteúdo de boas-vindas
- Introdução ao tema

[Capitulo]
Id: cap-1
Titulo: Prevenção de Doenças
Icone: fas fa-shield-alt

[Secao]
Id: cap-1-1
Titulo: Vacinação
Texto:
- Importância da vacinação
- Calendário vacinal
```

#### Fase 4: Teste de publicação (5 minutos)
```
1. Copiar do arquivo final em txt para pasta /datatxt
2. Copiar pasta imagens da pasta /images local para a pasta /images do projeto
3. Execução do comando de build em desenvolvimento: npm run dev
4. Observar logs de conversão e estatísticas 
5. Acessar localhost: http://localhost:5173/ (Ou porta informada)
```

#### Fase 5: Homologação (1-3 horas)
```
1. Homologar minisite para identificar possíveis erros na estruturação do conteúdo
2. Caso necessário, ajustar conteúdo e repetir a fase 4
3. Criar pacote com a pasta /images (contendo as imagens) e arquivo txt final
4. Enviar para o time de desenvolvimento realizar o processo de publicação
```

## ✅ Considerações Finais

### Por que Adotar este Framework?

**Para o DATASUS:**

- 🎯 **Foco no conteúdo**, não na tecnologia
- 💰 **Economia significativa** de recursos
- ⚡ **Velocidade incomparável** de entrega
- 🛡️ **Qualidade garantida** com padrões GOV.BR
- 📈 **Escalabilidade** para dezenas de projetos

**Para os Cidadãos:**

- 👥 **Experiência consistente** em todos os sites
- ♿ **Acessibilidade** para todos os usuários
- 📱 **Funcionalidade mobile** nativa
- 🔍 **Encontrabilidade** com SEO otimizado

**Para as Equipes:**

- 🎨 **Processo simplificado** de criação
- 🔄 **Reutilização** de componentes
- 📚 **Documentação completa** e exemplos
- 🛠️ **Ferramentas automatizadas**

### Visão de Futuro

Este framework representa uma mudança de paradigma na criação de conteúdo digital por meio de mini-sites. Focamos em:

1. **Padronização** que garante qualidade
2. **Automação** que elimina trabalho repetitivo  
3. **Simplicidade** que empodera equipes de conteúdo
4. **Escalabilidade** que permite crescimento sustentável

**O resultado:** Mais tempo dedicado ao que realmente importa - criar conteúdo de qualidade para a saúde pública brasileira.

---

**🇧🇷 Desenvolvido para fortalecer a difusão de informações, conhecimento e para garantir a melhoria da saúde das pessoas**

## 🤝 Contribuições

Contribuições são bem-vindas! Para sugestões, melhorias ou correção de bugs, por favor, abra uma *issue* ou envie um *pull request*.