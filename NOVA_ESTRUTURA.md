# Nova Estrutura de Conteúdo Sequencial

## 📋 O que mudou

A aplicação foi migrada para uma nova estrutura de conteúdo que permite:

### ✅ **Conteúdo Sequencial Misto**
- Texto, imagens, listas, links e aspas podem ser misturados em qualquer ordem
- Preserva a ordem exata dos elementos como definido no arquivo TXT
- Múltiplos elementos do mesmo tipo no mesmo nível

### 🎨 **Novos Tipos de Conteúdo**
- **`texto`**: Array de parágrafos (mantém quebras de linha)
- **`imagem`**: { src, alt } (sempre juntos no TXT)
- **`lista`**: { titulo, itens: [] } (com título opcional)
- **`link`**: { titulo, url } (links externos)
- **`aspas`**: String com citação (novo tipo)

### 📁 **Estrutura Hierárquica Mantida**
- Capítulo → Seção → Ponto preservados
- Compatibilidade com navegação existente
- Breadcrumbs e busca funcionando

## 📝 Sintaxe do Arquivo TXT

### Exemplo Completo:
```txt
[Capa]
Titulo: Título da Capa
Texto: Primeiro parágrafo da capa.
Imagem: /imagem1.png
Alt: Descrição da imagem 1
Texto: Texto após a imagem.
TituloLink: Site Externo  
UrlLink: https://exemplo.com
Aspas: Esta é uma citação importante.

[Capitulo]
Id: cap-1
Titulo: Capítulo de Exemplo
Icone: fas fa-example

Texto: Este é o início do capítulo.

Imagem: /imagem-cap.jpg
Alt: Imagem do capítulo

TituloLista: Itens Importantes
Lista:
- Item 1
- Item 2
- Item 3

Texto: Texto entre a lista e o link.

TituloLink: Documentação
UrlLink: https://docs.com

Aspas: "Citação inspiradora"

Imagem: /imagem-final.png
Alt: Imagem final

Texto: Conclusão do capítulo.
```

## 🔧 Componentes Atualizados

### 1. **ContentRenderer.vue** (Novo)
Renderiza dinamicamente todos os tipos de conteúdo sequencial.

### 2. **CapituloView.vue**
- Substituiu conteúdo antigo por `<ContentRenderer :conteudo="capitulo.conteudo" />`

### 3. **SecaoView.vue**  
- Substituiu conteúdo antigo por `<ContentRenderer :conteudo="secao.conteudo" />`

### 4. **PontoView.vue**
- Substituiu conteúdo antigo por `<ContentRenderer :conteudo="ponto.conteudo" />`

### 5. **dataService.js**
- Busca atualizada para nova estrutura
- Suporte a todos os novos tipos de conteúdo

## 🚀 Como Usar

1. **Editar o TXT**: Use a nova sintaxe com elementos sequenciais
2. **Converter**: `node mini-apps/scripts/convert-to-new-format.js`
3. **Copiar JSON**: Para `public/data/guia-clima-base.json`
4. **Testar**: A aplicação Vue já está configurada

## 💡 Vantagens

1. **Flexibilidade**: Misture conteúdo como quiser
2. **Ordem Preservada**: Exatamente como escrito no TXT
3. **Novos Tipos**: Aspas e links externos
4. **Múltiplas Imagens**: Várias imagens no mesmo nível
5. **Compatibilidade**: Navegação hierárquica mantida

## 🧪 Teste Rápido

Execute para testar a conversão:
```bash
cd mini-apps/scripts
node test-new-structure.js
```

O arquivo de teste `teste-sequencial.txt` demonstra todos os tipos de conteúdo funcionando.
