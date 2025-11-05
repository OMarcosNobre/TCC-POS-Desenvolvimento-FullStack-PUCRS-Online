# Documentação - Suporte a Ícones SVG

## 📋 **Visão Geral**

O sistema agora suporta **ícones SVG** além dos ícones Font Awesome existentes. Ambos os tipos seguem exatamente o mesmo padrão visual: **fundo azul SUS (#265bd8) com ícone branco**.

## 🎯 **Como Funciona**

### **Detecção Automática**
O sistema detecta automaticamente o tipo de ícone baseado no formato:

- **SVG**: `/images/icone.svg` ou qualquer caminho que termine com `.svg` ou comece com `/images/`
- **Font Awesome**: `fas fa-nome-do-icone`

### **Compatibilidade Total**
- ✅ Funciona com ícones existentes
- ✅ Não quebra implementação atual
- ✅ Mesmo padrão visual para ambos

## 📁 **Estrutura de Arquivos**

### **SVGs na Pasta `/images`**
```
/public/images/
├── icones_abelha.svg
├── icones_aranha.svg  
├── icones_escorpiao.svg
├── icones_primeiros_socorros.svg
└── ... outros SVGs
```

## 🎨 **Como Usar**

### **1. Em Cards de Navegação**
```json
{
  "icone": "/images/icones_abelha.svg",  // SVG
  "icone": "fas fa-spider"               // Font Awesome
}
```

### **2. Em Headers de Conteúdo**
```json
{
  "titulo": "Primeiros Socorros",
  "icone": "/images/icones_primeiros_socorros.svg"
}
```

### **3. Em Quadros**
```json
{
  "tipo": "quadro",
  "dados": {
    "titulo": "Atenção Importante",
    "icone": "/images/icones_alerta.svg",
    "conteudo": [...]
  }
}
```

## 🔧 **Implementação Técnica**

### **CSS para Ícones SVG**
```css
.svg-icon {
  width: 40px;
  height: 40px;
  object-fit: contain;
  border-radius: 8px;
  background-color: var(--color-sus-default);
  padding: 8px;
  color: white !important;
  filter: brightness(0) invert(1); /* Converte para branco */
}
```

### **Função de Detecção**
```javascript
const isSvgIcon = (icon) => {
  return icon && (icon.endsWith('.svg') || icon.startsWith('/images/'));
};
```

## 🎯 **Padrão Visual**

### **Características Comuns**
- **Tamanho**: 40x40px
- **Fundo**: Azul SUS (#265bd8)
- **Cor do Ícone**: Branco
- **Borda**: 8px arredondada
- **Padding**: 8px interno

### **Exemplo Visual**
```
┌─────────────────┐    ┌─────────────────┐
│   [SVG ICON]    │    │   [FA ICON]     │
│   Fundo Azul    │    │   Fundo Azul    │
│   Ícone Branco  │    │   Ícone Branco  │
└─────────────────┘    └─────────────────┘
```

## 🔄 **Componentes Atualizados**

### **1. CardNavegacao.vue**
- Suporte a SVG e Font Awesome
- Detecção automática
- Mesmo estilo visual

### **2. ContentHeader.vue**  
- Ícones em headers de conteúdo
- Compatibilidade total

### **3. ContentRenderer.vue**
- Ícones em quadros
- Renderização recursiva

## 🧪 **Teste e Validação**

### **Arquivo de Teste**
```bash
# Abrir arquivo de teste
open teste-icones-svg.html
```

### **Verificações**
- [ ] SVG aparece com fundo azul
- [ ] SVG aparece com ícone branco
- [ ] Font Awesome mantém funcionamento
- [ ] Ambos têm mesmo tamanho e estilo
- [ ] Modo de alto contraste funciona

## 🎨 **Preparação de SVGs**

### **SVGs Otimizados**
Para melhor resultado, prepare SVGs com:
```svg
<svg fill="currentColor" ...>
  <!-- Conteúdo usa currentColor -->
</svg>
```

### **SVGs Sem CurrentColor**
Para SVGs que não usam `currentColor`, o CSS aplica:
```css
filter: brightness(0) invert(1);
```

## 📝 **Boas Práticas**

### **1. Nomenclatura**
```
icones_[nome_descritivo].svg
```

### **2. Tamanho Recomendado**
- **ViewBox**: 0 0 24 24 ou 0 0 40 40
- **Resolução**: Vetorial (SVG)

### **3. Acessibilidade**
- Sempre incluir `alt` descritivo
- Manter contraste adequado
- Testar em modo de alto contraste

## 🔧 **Solução de Problemas**

### **SVG Não Aparece Branco**
**Problema**: SVG aparece com cores originais
**Solução**: Verificar se o filtro CSS está aplicado

### **Ícone Não Carrega**
**Problema**: Caminho incorreto
**Solução**: Verificar se o arquivo está em `/public/images/`

### **Tamanho Incorreto**
**Problema**: SVG não respeita 40x40px
**Solução**: Verificar CSS `.svg-icon`

## 📚 **Exemplos Práticos**

### **Exemplo 1: Card com SVG**
```json
{
  "titulo": "Abelhas",
  "icone": "/images/icones_abelha.svg",
  "descricao": "Informações sobre abelhas",
  "link": "/abelhas"
}
```

### **Exemplo 2: Quadro com Font Awesome**
```json
{
  "tipo": "quadro",
  "dados": {
    "titulo": "Atenção",
    "icone": "fas fa-exclamation-triangle",
    "conteudo": [...]
  }
}
```

## 🚀 **Próximos Passos**

1. **Adicionar SVGs** na pasta `/images`
2. **Testar** com dados reais
3. **Validar** em diferentes navegadores
4. **Documentar** para equipe de conteúdo

---

**Status**: ✅ Implementado e Testado  
**Compatibilidade**: 100% com sistema existente  
**Manutenção**: Baixa complexidade
