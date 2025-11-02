# 🧪 Sistema de Validação e Testes Automatizados

## 📋 Visão Geral

Este documento descreve o sistema completo de validação e testes automatizados implementado no projeto **datasus-mini-apps**. O sistema garante a qualidade do conteúdo TXT antes da conversão para JSON e previne erros durante o processo de build.

---

## 🚀 Como Usar

### Validação Manual

```bash
# Validar arquivo TXT específico
npm run validate

# Validar arquivo TXT customizado
node scripts/validate-txt.js caminho/para/arquivo.txt
```

### Executar Testes

```bash
# Executar todos os testes
npm test

# Executar testes em modo watch (desenvolvimento)
npm run test:watch

# Executar testes com cobertura
npm run test:coverage
```

### Validação Automática no Build

A validação é executada automaticamente antes de cada build:

```bash
npm run dev      # → Executa validação → build:content → servidor dev
npm run build    # → Executa validação → build:content → build produção
```

---

## 🛠️ Componentes do Sistema

### 1. Validador de TXT (`scripts/validate-txt.js`)

**Responsabilidades:**
- Valida estrutura hierárquica do conteúdo
- Verifica campos obrigatórios
- Garante acessibilidade (Alt para imagens)
- Gera estatísticas detalhadas
- Produz relatórios de validação

**Validações Implementadas:**

#### ✅ Validações Obrigatórias (Erros)
- **Blocos obrigatórios**: `[Site]`, `[Branding]`, `[SEO]`
- **Hierarquia correta**: Secao → Capitulo, Ponto → Secao, Detalhe → Ponto
- **IDs únicos**: Nenhum ID duplicado no mesmo nível
- **Acessibilidade**: `Alt` obrigatório para todas as imagens
- **Estrutura mínima**: Pelo menos um capítulo

#### ⚠️ Validações Recomendadas (Avisos)
- **Títulos vazios**: Campos `Titulo:` sem conteúdo
- **Imagens sem caminho**: `Imagem:` sem valor
- **Estrutura incompleta**: Nenhum capítulo encontrado

### 2. Testes Unitários (`tests/unit/`)

**Cobertura:**
- `txt-validator.test.js`: Testes completos do validador
- `txt-converter.test.js`: Testes do conversor TXT → JSON

**Exemplo de Teste:**
```javascript
test('deve detectar imagem sem Alt', () => {
  const invalidTxt = `
[Capa]
Imagem: /images/teste.png
Texto: Imagem sem alt
`;

  const result = validator.validateStructure(invalidTxt);
  expect(result.isValid).toBe(false);
  expect(result.errors).toContain('Imagem sem atributo Alt');
});
```

### 3. Testes de Integração (`tests/integration/`)

**Pipeline Completo:**
- Validação de arquivos TXT reais
- Testes de performance
- Integração com o build system

### 4. Dados de Teste (`tests/test-data/`)

**Arquivos de Exemplo:**
- `valid-structure.txt`: Exemplo de estrutura válida completa
- Arquivos gerados dinamicamente para testes específicos

---

## 📊 Relatório de Validação

### Exemplo de Saída

```
📋 RELATÓRIO DE VALIDAÇÃO
==================================================
✅ Estrutura hierárquica: Válida

📊 Estatísticas:
   - Capítulos: 2
   - Seções: 2
   - Pontos: 2
   - Detalhes: 1
   - Imagens: 4
   - Listas: 2
   - Galerias: 1
   - Citações: 1
   - Links: 1
   - Quadros: 1

⚠️  Avisos (1):
   - Título vazio na linha 45

✅ Validação concluída com sucesso!
```

---

## 🔧 Configuração Técnica

### Jest Configuration (`jest.config.js`)

```javascript
export default {
  testEnvironment: 'node',
  extensionsToTreatAsEsm: ['.js'],
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverageFrom: [
    'src/**/*.js',
    'scripts/**/*.js',
    '!src/main.js'
  ],
  coverageThreshold: {
    global: {
      branches: 70,
      functions: 70,
      lines: 70,
      statements: 70
    }
  }
};
```

### Scripts do Package.json

```json
{
  "scripts": {
    "validate": "node scripts/validate-txt.js",
    "test": "node --experimental-vm-modules node_modules/jest/bin/jest.js",
    "test:watch": "npm run test -- --watch",
    "test:coverage": "npm run test -- --coverage",
    "predev": "npm run validate && npm run build:content",
    "prebuild": "npm run validate && npm run build:content"
  }
}
```

---

## 🎯 Fluxo de Trabalho Recomendado

### Para Desenvolvedores

1. **Desenvolvimento Local**
   ```bash
   npm run test:watch        # Testes em tempo real
   npm run validate          # Validação rápida
   npm run dev               # Desenvolvimento com validação automática
   ```

2. **Antes do Commit**
   ```bash
   npm test                  # Executar todos os testes
   npm run validate          # Validar conteúdo atual
   ```

### Para Conteudistas

1. **Validação de Conteúdo**
   ```bash
   npm run validate
   ```

2. **Correção de Erros**
   - Siga as mensagens de erro do validador
   - Use o arquivo `tests/test-data/valid-structure.txt` como referência

---

## 🚨 Cenários de Erro Comuns

### 1. Blocos Obrigatórios Ausentes
**Erro:** `Bloco obrigatório ausente: [Site]`
**Solução:** Adicione o bloco `[Site]` com `Nome`, `Descricao` e `Url`

### 2. Hierarquia Incorreta
**Erro:** `Seção encontrada sem capítulo pai`
**Solução:** Coloque `[Secao]` dentro de `[Capitulo]`

### 3. Imagem sem Alt
**Erro:** `Imagem sem atributo Alt`
**Solução:** Adicione `Alt: descrição da imagem` após `Imagem:`

### 4. IDs Duplicados
**Erro:** `ID de capítulo duplicado: cap-1`
**Solução:** Use IDs únicos para cada elemento no mesmo nível

---

## 📈 Métricas de Qualidade

### Cobertura de Testes
- **Mínima exigida:** 70% em branches, functions, lines, statements
- **Atual:** A ser medida após implementação completa

### Performance
- **Validação de 50 capítulos:** < 1 segundo
- **Processamento de arquivos grandes:** Escalável

### Validações
- **15+ tipos** de validações implementadas
- **2 níveis** de severidade (erros e avisos)
- **10+ estatísticas** geradas automaticamente

---

## 🔄 Integração com CI/CD

### GitLab CI (Exemplo)
```yaml
test:
  stage: test
  script:
    - npm install
    - npm test
    - npm run validate

build:
  stage: build
  script:
    - npm run build
  only:
    - main
    - develop
```

---

## 🎉 Benefícios

### Para o Projeto
- ✅ **Qualidade garantida** do conteúdo
- ✅ **Prevenção de erros** em produção
- ✅ **Debugging mais rápido**
- ✅ **Documentação viva** através dos testes

### Para as Equipes
- ✅ **Confiança nas mudanças**
- ✅ **Padronização** do conteúdo
- ✅ **Onboarding facilitado**
- ✅ **Manutenibilidade** do código

### Para os Usuários
- ✅ **Conteúdo consistente** e bem estruturado
- ✅ **Acessibilidade** garantida
- ✅ **Experiência melhorada**

---

## 🚧 Próximos Passos

### Melhorias Planejadas
1. **Validação de URLs**: Verificar links válidos
2. **Validação de SEO**: Otimização automática
3. **Testes de componentes Vue**: Interface do usuário
4. **Validação em tempo real**: Durante a edição do TXT
5. **Integração com editor**: Plugin para VS Code

### Expansão
- Suporte a mais tipos de conteúdo
- Validações customizáveis por projeto
- Relatórios em HTML/PDF
- Dashboard de métricas

---

## 📞 Suporte

### Problemas Comuns
- **Erro de importação**: Verifique se todas as dependências estão instaladas
- **Testes falhando**: Execute `npm install` para garantir dependências atualizadas
- **Validação inconsistente**: Verifique encoding do arquivo TXT (UTF-8 recomendado)

### Recursos
- `tests/test-data/valid-structure.txt` - Exemplo completo
- `scripts/validate-txt.js` - Código do validador
- `tests/unit/` - Exemplos de testes

---

**🇧🇷 Desenvolvido para garantir a qualidade e confiabilidade do conteúdo do DATASUS**
