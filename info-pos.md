# PÓS-GRADUAÇÃO EM DESENVOLVIMENTO FULL STACK

**TÍTULO DO TRABALHO**

**NOME DO ALUNO**

**Orientador:** Nome do Orientador
**Ano**

---

## SUMÁRIO

1.  [CONTEXTUALIZAÇÃO DA PROPOSTA](#1-contextualização-da-proposta)
2.  [OBJETIVOS DA CONSTRUÇÃO DA SOLUÇÃO](#2-objetivos-da-construção-da-solução)
3.  [ELABORAÇÃO DA JORNADA DO USUÁRIO](#3-elaboração-da-jornada-do-usuário)
4.  [APELO MERCADOLÓGICO DA SOLUÇÃO](#4-apelo-mercadológico-da-solução)
5.  [CICLO DE DESENVOLVIMENTO DA SOLUÇÃO](#5-ciclo-de-desenvolvimento-da-solução)
6.  [MOCKUP DA PROPOSTA DE SOLUÇÃO](#6-mockup-da-proposta-de-solução)
7.  [ARQUITETURA DE SOFTWARE](#7-arquitetura-de-software)
8.  [VALIDAÇÃO DA SOLUÇÃO](#8-validação-da-solução)
9.  [REGISTROS DAS EVIDÊNCIAS DO PROJETO](#9-registros-das-evidências-do-projeto)
10. [CONSIDERAÇÕES FINAIS E EXPECTATIVAS](#10-considerações-finais-e-expectativas)
11. [REFERÊNCIAS](#11-referências)

---

### 1. CONTEXTUALIZAÇÃO DA PROPOSTA

Antes da criação do framework DATASUS, o processo de desenvolvimento de minisites institucionais era longo, caro e pouco padronizado. Cada novo minisite começava com uma oficina de design sprint que durava cerca de uma semana, envolvendo equipes de conteúdo, design e desenvolvimento. Ao final, cada minisite era criado praticamente do zero, com sua própria identidade visual, estrutura e fluxo de navegação.

Esse modelo gerava diversos problemas:
*   **Falta de unidade visual e de experiência**: Cada minisite tinha sua própria “cara”, dificultando a identificação institucional e a navegação consistente para o usuário.
*   **Retrabalho constante**: Para cada novo projeto, era necessário refazer toda a jornada de UX, desenvolvimento front-end e back-end, além de adaptar o conteúdo para atender normas de acessibilidade, identidade visual e requisitos institucionais.
*   **Alto custo**: O custo médio para implementar cada minisite era de aproximadamente R$ 140 mil, considerando horas de trabalho de múltiplas equipes e revisões sucessivas.
*   **Baixa escalabilidade**: O processo não permitia reaproveitamento de componentes, nem automação de etapas, tornando a expansão do ecossistema digital lenta e onerosa.

A necessidade de modernizar, padronizar e automatizar esse fluxo motivou o desenvolvimento do framework DATASUS. A solução implementada une um pipeline de conversão de conteúdo (um script Node.js que transforma arquivos `.txt` em `.json`) a um motor front-end desacoplado, baseado em Vue.js e no Design System GOV.BR, que renderiza dinamicamente o conteúdo.

### 2. OBJETIVOS DA CONSTRUÇÃO DA SOLUÇÃO

*   **Objetivo estratégico**: Transformar o processo de criação de minisites institucionais, tornando-o ágil, padronizado, acessível e sustentável, promovendo autonomia editorial e eficiência operacional.

*   **Objetivos específicos**:
    *   Automatizar a conversão de conteúdo textual (formato `.txt`) em uma estrutura de dados padronizada (formato `.json`), pronta para publicação.
    *   Permitir que equipes de conteúdo criem e atualizem minisites sem depender de desenvolvedores, editando apenas um arquivo de texto.
    *   Garantir conformidade com normas de acessibilidade, identidade visual (GOV.BR) e requisitos institucionais de forma centralizada no motor front-end.
    *   Reduzir drasticamente o tempo e o custo de implementação de novos minisites.
    *   Facilitar a manutenção, evolução e escalabilidade do ecossistema digital do DATASUS.

### 3. ELABORAÇÃO DA JORNADA DO USUÁRIO

**Antes do framework:**
1.  Oficinas de design sprint de uma semana para cada minisite.
2.  Criação manual de identidade visual, estrutura e navegação.
3.  Retrabalho para adaptar conteúdo e código às normas institucionais.
4.  Dependência total de equipes técnicas para cada ajuste ou atualização.
5.  Processo demorado, caro e sujeito a inconsistências.

**Depois do framework (com a solução implementada):**
1.  Oficinas de cocriação focadas apenas na estrutura e conteúdo, com uso de modelos padronizados.
2.  Redatores preenchem um modelo `.txt` intuitivo (como o `datatxt/guia-base.txt`), sem necessidade de conhecimento técnico.
3.  O script `script-txt-to-json/script-txt-to-json.js` é executado automaticamente, convertendo o `.txt` no arquivo `public/data/conteudo-app.json`.
4.  O motor front-end (Vue.js) carrega este JSON e renderiza o conteúdo de forma padronizada, acessível e responsiva, alinhada ao Design System do GOV.BR.
5.  Atualizações e ajustes são feitos rapidamente no arquivo `.txt`, sem retrabalho ou dependência de desenvolvedores.
6.  O custo de implementação de cada minisite cai drasticamente, tornando o processo escalável e sustentável.

### 4. APELO MERCADOLÓGICO DA SOLUÇÃO

O framework DATASUS se inspira em soluções modernas como Headless CMS (Strapi, Contentful) e na arquitetura JAMstack, mas é customizado para o contexto público brasileiro, integrando nativamente o Design System GOV.BR (`@govbr-ds/core`) e priorizando acessibilidade.

Além de beneficiar diretamente o DATASUS, a solução pode ser adaptada para outros órgãos públicos, consultorias ou até como produto SaaS para gestão de conteúdo institucional.

Os principais beneficiados são:
*   **Desenvolvedores**: Focam na evolução do motor e em novas funcionalidades, em vez de refazerem o mesmo trabalho.
*   **Equipes de conteúdo**: Ganham total autonomia para publicar e atualizar informações.
*   **Gestores**: Obtêm mais controle, padronização e redução de custos.
*   **Cidadão**: Passa a ter acesso a informações mais claras, acessíveis, consistentes e confiáveis.

### 5. CICLO DE DESENVOLVIMENTO DA SOLUÇÃO

O ciclo de vida do projeto segue as melhores práticas de desenvolvimento de software moderno:

1.  **Planejamento**: Definição de requisitos, arquitetura e escolha de tecnologias (Vue.js, Vite, Node.js).
2.  **Desenvolvimento do Pipeline**: Criação do script `script-txt-to-json.js` em Node.js para parsing, validação e conversão do `.txt` para `.json`.
3.  **Desenvolvimento do Front-end**: Estruturação da aplicação com Vite, criação de componentes reutilizáveis em Vue.js (`src/components`), e configuração do roteamento dinâmico com `vue-router` (`src/router/index.js`).
4.  **Integração e Testes**: Testes de integração entre o pipeline de conteúdo e o front-end. Testes unitários podem ser adicionados com `Vitest` para validar tanto os scripts de conversão quanto os componentes Vue.
5.  **Automação e Deploy (CI/CD)**: O arquivo `.gitlab-ci.yml` define o pipeline de integração e entrega contínuas. O comando `npm run build` (que invoca `vite build`) gera os arquivos estáticos na pasta `dist/`, prontos para deploy em qualquer servidor web.
6.  **Validação e Homologação**: Revisão manual e automatizada (Lighthouse, aXe) em ambiente de staging antes do go-live.
7.  **Evolução Contínua**: Refino dos scripts, componentes e documentação (`.md`) conforme o feedback dos usuários e novas demandas.

O versionamento é controlado por Git, com ambientes separados para desenvolvimento e produção, garantindo estabilidade e segurança.

### 6. MOCKUP DA PROPOSTA DE SOLUÇÃO

Em vez de mockups estáticos, podemos descrever as telas principais que já existem na aplicação, construídas a partir de componentes modulares:

*   **Página Inicial (`HomeView.vue`)**: Apresenta a capa do guia e a navegação principal para os capítulos, utilizando componentes como `BannerDinamico.vue` e `CardNavegacao.vue`.
*   **Páginas de Conteúdo (`CapituloView.vue`, `SecaoView.vue`)**: Estruturas que exibem o conteúdo hierárquico. Elas utilizam um componente central, o `ContentRenderer.vue`, para renderizar dinamicamente diferentes blocos de conteúdo (textos, imagens, galerias, listas) com base nos dados do JSON.
*   **Navegação**: Além dos cards, a `Sidebar.vue` oferece uma visão geral da estrutura do guia, e o `Breadcrumb.vue` mostra ao usuário sua localização atual.
*   **Busca (`BuscaView.vue`)**: Uma página dedicada que utiliza a função `searchContent` do `dataService.js` para realizar buscas em todo o conteúdo do guia.
*   **Componentes de Acessibilidade**: A solução já inclui `SkipLink.vue` (para pular para o conteúdo principal) e `CookieConsent.vue`, demonstrando a preocupação com as normas.

Esses componentes, combinados, formam um sistema de design flexível que se adapta ao conteúdo fornecido.

### 7. ARQUITETURA DE SOFTWARE

A arquitetura da solução é baseada no padrão JAMstack (JavaScript, APIs, and Markup), desacoplando o conteúdo da apresentação.

*   **Backend/Pipeline de Conteúdo**:
    *   **Tecnologia**: Node.js.
    *   **Funcionamento**: O script `script-txt-to-json/script-txt-to-json.js` atua como um parser que lê um arquivo `.txt` com sintaxe customizada. Ele valida a estrutura e gera um arquivo estático `public/data/conteudo-app.json`. Este script é o "backend" do sistema, executado em tempo de build.

*   **Frontend (Motor de Renderização)**:
    *   **Tecnologia**: Vue.js (versão 3) com Vite como ferramenta de build.
    *   **Estrutura**:
        *   **Roteamento**: `vue-router` (`src/router/index.js`) usa rotas dinâmicas baseadas em slugs (ex: `/:capituloSlug/:secaoSlug`) para criar URLs amigáveis e hierárquicas.
        *   **Gerenciamento de Dados**: O `src/services/dataService.js` é responsável por carregar o `conteudo-app.json`, fazer cache dos dados e fornecer funções para consultar qualquer parte do conteúdo (ex: `getCapituloBySlug`).
        *   **Componentização**: A interface é construída com componentes modulares e reutilizáveis (`src/components`), como `ContentRenderer.vue`, `CardNavegacao.vue`, e `ImageGallery.vue`, que se adaptam aos dados recebidos.
        *   **Design System**: O pacote `@govbr-ds/core` é integrado para garantir conformidade visual e de acessibilidade com o padrão do Governo Federal.
    *   **PWA (Progressive Web App)**: O plugin `vite-plugin-pwa` está configurado para que o site possa ser "instalado" e funcione offline.

*   **Infraestrutura e Automação**:
    *   **CI/CD**: O `.gitlab-ci.yml` automatiza os processos de build e deploy.
    *   **Build**: O Vite compila o projeto em arquivos HTML, CSS e JS estáticos na pasta `dist/`, que podem ser hospedados em qualquer servidor web ou CDN, garantindo alta performance e baixo custo.
    *   **Versionamento**: O código-fonte é inteiramente versionado com Git.

### 8. VALIDAÇÃO DA SOLUÇÃO

A validação da solução é garantida em múltiplas etapas:

1.  **Validação de Conteúdo**: O próprio script de conversão TXT→JSON atua como uma primeira camada de validação, garantindo que o conteúdo siga a estrutura esperada.
2.  **Testes Unitários**: Embora não implementados, a arquitetura permite a criação de testes unitários com `Vitest` para validar a lógica do `script-txt-to-json.js` e o comportamento dos componentes Vue de forma isolada.
3.  **Validação de Navegação**: O `dataService.js` e o `router/index.js` garantem que apenas rotas correspondentes a conteúdos existentes sejam renderizadas, com um fallback para uma página 404 (`NotFoundView.vue`).
4.  **Testes de Acessibilidade e Performance**: Ferramentas como Google Lighthouse e aXe podem ser usadas no ambiente de homologação para validar a conformidade com as normas de acessibilidade (WCAG) e medir o desempenho da aplicação.
5.  **Homologação**: O deploy em um ambiente de `staging` (homologação) permite que a equipe de conteúdo e os gestores validem o resultado final antes da publicação em produção.

### 9. REGISTROS DAS EVIDÊNCIAS DO PROJETO

Todas as etapas do projeto deixam evidências concretas no repositório:

*   **Repositório Git**: O histórico de commits no diretório `.git` serve como um diário de todas as alterações, implementações e correções.
*   **Documentação**: Arquivos como `README.md`, `HIERARQUIA-DETALHES.MD` e `MELHORIAS-IMPLEMENTADAS.MD` documentam a arquitetura, as decisões e o progresso do projeto.
*   **Exemplo de Conteúdo (Input)**: O arquivo `datatxt/guia-base.txt` é a evidência da fonte de conteúdo editável pelos redatores.
*   **Conteúdo Processado (Output)**: O arquivo `public/data/conteudo-app.json` é a evidência do artefato gerado pelo pipeline, que serve como API para o front-end.
*   **Evidências do Front-end**: Toda a estrutura de pastas e arquivos em `src/` (views, componentes, serviços) evidencia a implementação do motor de renderização desacoplado.
*   **Relatórios de Testes**: Os resultados de ferramentas como Lighthouse podem ser salvos como artefatos para comprovar a qualidade e performance da aplicação.

### 10. CONSIDERAÇÕES FINAIS E EXPECTATIVAS

A criação do framework DATASUS representa uma mudança de paradigma na gestão de conteúdo digital institucional. O que antes era um processo caro, demorado e sujeito a inconsistências, tornou-se ágil, padronizado e sustentável através de uma arquitetura moderna e desacoplada. O impacto é sentido não só na redução de custos (de cerca de R$ 140 mil por minisite para uma fração desse valor), mas também na qualidade, acessibilidade e governança do ecossistema digital.

A solução implementada prova que é possível aliar autonomia editorial com padronização técnica, liberando desenvolvedores para tarefas de maior valor agregado e empoderando as equipes de conteúdo.

A expectativa é que a solução continue evoluindo, incorporando novas integrações, APIs e fluxos colaborativos, e que sirva de referência para outros órgãos públicos e projetos de transformação digital no governo.

### 11. REFERÊNCIAS

*   GOV.UK Service Manual: https://www.gov.uk/service-manual/publishing
*   Design System GOV.BR: https://govbr.github.io/design-system/
*   Contentful: https://www.contentful.com/
*   Strapi: https://strapi.io/
*   JAMStack: https://jamstack.org/
*   Vue.js: https://vuejs.org/
*   Vite: https://vitejs.dev/
*   Documentação interna do projeto DATASUS
