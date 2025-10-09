# DATASUS Mini Apps Framework

Framework para criação de mini aplicativos e sites do DATASUS utilizando Vue 3, Vite e Design System GOV.BR.

## 🚀 Como Usar (Simples e Direto)

### **Para criar um novo projeto:**

1. **Duplique** a pasta `datasus-mini-apps`:
   ```bash
   cp -r datasus-mini-apps meu-novo-projeto
   cd meu-novo-projeto
   ```

2. **Substitua** o conteúdo de `public/data/conteudo-app.json` pelo seu conteúdo:
   ```bash
   # Edite o arquivo com seu conteúdo
   ```

3. **Execute** para desenvolvimento:
   ```bash
   npm install
   npm run dev
   ```

4. **Build** para produção:
   ```bash
   npm run build
   ```

## 📁 Estrutura do Projeto

```
datasus-mini-apps/
├── public/
│   └── data/
│       ├── conteudo-app.json     ← SEU CONTEÚDO AQUI
│       └── exemplo-com-detalhes.json  ← TEMPLATE/REFERÊNCIA
├── src/                          ← Código Vue (não precisa editar)
└── package.json                  ← Dependências
```

## 🎯 Estrutura do Arquivo JSON

Edite `public/data/conteudo-app.json` seguindo este modelo:

```json
{
  "site": {
    "nome": "Nome do Seu Projeto",
    "descricao": "Descrição do projeto",
    "url": "https://seuprojeto.saude.gov.br"
  },
  "branding": {
    "logo": "/images/logo.svg",
    "logoContraste": "/images/logo-contraste.svg",
    "favicon": "/images/favicon.png",
    "ogImage": "/images/og-image.jpg"
  },
  "seo": {
    "titulo": "Título SEO do Projeto",
    "descricao": "Descrição SEO completa",
    "analyticsId": "G-XXXXXXXXXX",
    "googleTagManager": "GTM-XXXXXXX",
    "ogimage": "/images/og-image.jpg",
    "ogtype": "website",
    "twittercard": "summary_large_image",
    "twittersite": "@minsaude",
    "keywords": "palavras,chave,separadas,por,vírgula"
  },
  "capa": {
    "titulo": "Título da Capa",
    "conteudo": [
      {
        "tipo": "texto",
        "dados": ["Parágrafos de texto"]
      },
      {
        "tipo": "imagem",
        "dados": {
          "src": "/images/imagem.jpg",
          "alt": ["Descrição da imagem"]
        }
      },
      {
        "tipo": "aspas",
        "dados": "Citação destacada"
      },
      {
        "tipo": "link",
        "dados": {
          "titulo": "Título do link",
          "url": "https://exemplo.com"
        }
      },
      {
        "tipo": "lista",
        "dados": {
          "titulo": "Título da lista",
          "itens": ["Item 1", "Item 2", "Item 3"]
        }
      }
    ]
  },
  "capitulos": [
    {
      "id": "cap-1",
      "slug": "slug-do-capitulo",
      "titulo": "Título do Capítulo",
      "icone": "fas fa-icone",
      "conteudo": [...],
      "secoes": [
        {
          "id": "cap-1-1",
          "slug": "slug-da-secao",
          "titulo": "Título da Seção",
          "icone": "fas fa-icone",
          "conteudo": [...],
          "pontos": [
            {
              "id": "cap-1-1-1",
              "slug": "slug-do-ponto",
              "titulo": "Título do Ponto",
              "icone": "fas fa-icone",
              "conteudo": [...],
              "detalhes": [
                {
                  "id": "cap-1-1-1-1",
                  "slug": "slug-do-detalhe",
                  "titulo": "Título do Detalhe",
                  "descricao": "Descrição do detalhe",
                  "conteudo": [...]
                }
              ]
            }
          ]
        }
      ]
    }
  ]
}
```

## 🛠️ Tecnologias Incluídas

- **Vue 3** + **Vite** - Framework moderno
- **GOV.BR Design System** - Componentes oficiais
- **SEO Avançado** - Meta tags automáticas
- **PWA** - Funcionalidade mobile nativa
- **Performance** - Otimizações automáticas

## 📊 Funcionalidades Automáticas

- ✅ **SEO completo** com Open Graph e Twitter Cards
- ✅ **Sitemap automático** baseado no conteúdo
- ✅ **Design responsivo** com GOV.BR
- ✅ **PWA** para instalação nativa
- ✅ **Busca interna** no conteúdo
- ✅ **Navegação hierárquica** automática

## 🎨 Tipos de Conteúdo Suportados

No seu JSON, você pode usar:

- **Texto** - Parágrafos formatados
- **Imagens** - Com descrição (alt text)
- **Listas** - Ordenadas e não ordenadas
- **Links** - Internos e externos
- **Aspas** - Citações destacadas

## 🚀 Deploy

Após o build (`npm run build`), os arquivos ficam na pasta `dist/` prontos para deploy em qualquer servidor web.

## 📋 Exemplo de Uso

```bash
# 1. Duplicar
cp -r datasus-mini-apps guia-saude-publica

# 2. Editar conteúdo
cd guia-saude-publica
# Edite public/data/conteudo-app.json

# 3. Desenvolvimento
npm run dev

# 4. Produção
npm run build
```

## 🤝 Suporte

- **Template**: Use `exemplo-com-detalhes.json` como referência
- **Git**: Versão complexa salva na branch `framework-complexo`
- **Documentação**: Este README contém tudo que precisa

---

**Desenvolvido para fortalecer a saúde pública brasileira** 🇧🇷
