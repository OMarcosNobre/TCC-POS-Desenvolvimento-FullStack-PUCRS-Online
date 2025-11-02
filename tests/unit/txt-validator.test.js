import { TxtValidator } from '../../scripts/validate-txt.js';

describe('TxtValidator', () => {
  let validator;

  beforeEach(() => {
    validator = new TxtValidator();
  });

  describe('validação de estrutura básica', () => {
    test('deve validar estrutura TXT válida', () => {
      const validTxt = `
[Site]
Nome: Meu Site
Descricao: Descrição do site
Url: https://exemplo.com

[Branding]
Logo: /images/logo.svg
Favicon: /images/favicon.png

[SEO]
Titulo: Título SEO
Descricao: Descrição SEO

[Capa]
Titulo: Página Inicial
Texto: Bem-vindo ao site

[Capitulo]
Id: cap-1
Titulo: Primeiro Capítulo
Icone: fas fa-book
Texto: Conteúdo do capítulo
`;

      const result = validator.validateStructure(validTxt);
      
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
      expect(result.stats.chapters).toBe(1);
    });

    test('deve detectar blocos obrigatórios ausentes', () => {
      const invalidTxt = `
[Capa]
Titulo: Página Inicial

[Capitulo]
Id: cap-1
Titulo: Capítulo sem blocos obrigatórios
`;

      const result = validator.validateStructure(invalidTxt);
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Bloco obrigatório ausente: [Site]');
      expect(result.errors).toContain('Bloco obrigatório ausente: [Branding]');
      expect(result.errors).toContain('Bloco obrigatório ausente: [SEO]');
    });

    test('deve detectar hierarquia incorreta', () => {
      const invalidTxt = `
[Site]
Nome: Site

[Branding]
Logo: /logo.svg

[SEO]
Titulo: SEO

[Secao]
Id: sec-1
Titulo: Seção sem capítulo pai
`;

      const result = validator.validateStructure(invalidTxt);
      
      expect(result.isValid).toBe(false);
      expect(result.errors.join('|')).toContain('Seção encontrada sem capítulo pai');
    });
  });

  describe('validação de IDs', () => {
    test('deve detectar IDs duplicados', () => {
      const invalidTxt = `
[Site]
Nome: Site

[Branding]
Logo: /logo.svg

[SEO]
Titulo: SEO

[Capitulo]
Id: cap-1
Titulo: Capítulo 1

[Capitulo]
Id: cap-1
Titulo: Capítulo 2 com ID duplicado
`;

      const result = validator.validateStructure(invalidTxt);
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('ID de capítulo duplicado: cap-1');
    });
  });

  describe('validação de imagens', () => {
    test('deve detectar imagem sem Alt', () => {
      const invalidTxt = `
[Site]
Nome: Site

[Branding]
Logo: /logo.svg

[SEO]
Titulo: SEO

[Capa]
Imagem: /images/teste.png
Texto: Imagem sem alt
`;

      const result = validator.validateStructure(invalidTxt);
      
      expect(result.isValid).toBe(false);
      expect(result.errors).toContain('Imagem sem atributo Alt na linha 12');
    });

    test('deve detectar Alt vazio', () => {
      const invalidTxt = `
[Site]
Nome: Site

[Branding]
Logo: /logo.svg

[SEO]
Titulo: SEO

[Capa]
Imagem: /images/teste.png
Alt:
Texto: Alt vazio
`;

      const result = validator.validateStructure(invalidTxt);
      
      expect(result.isValid).toBe(false);
      expect(result.errors.join('|')).toContain('Alt vazio para imagem');
    });

    test('deve aceitar imagem com Alt válido', () => {
      const validTxt = `
[Site]
Nome: Site

[Branding]
Logo: /logo.svg

[SEO]
Titulo: SEO

[Capa]
Imagem: /images/teste.png
Alt: Descrição da imagem
Texto: Imagem com alt válido
`;

      const result = validator.validateStructure(validTxt);
      
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
      expect(result.stats.images).toBe(1);
    });
  });

  describe('estatísticas', () => {
    test('deve contar elementos corretamente', () => {
      const txtWithElements = `
[Site]
Nome: Site

[Branding]
Logo: /logo.svg

[SEO]
Titulo: SEO

[Capa]
Titulo: Capa
Imagem: /img1.png
Alt: Imagem 1
Aspas: Citação importante
TituloLink: Link 1
UrlLink: /link1
Lista:
- Item 1
- Item 2

[Galeria]
Imagem: /gal1.png
Alt: Galeria 1

[Capitulo]
Id: cap-1
Titulo: Capítulo
Texto: Texto

[Secao]
Id: sec-1
Titulo: Seção

[Ponto]
Id: ponto-1
Titulo: Ponto

[Detalhe]
Id: det-1
Titulo: Detalhe

[Quadro]
Titulo: Quadro
Texto: Conteúdo do quadro
`;

      const result = validator.validateStructure(txtWithElements);
      
      expect(result.stats.chapters).toBe(1);
      expect(result.stats.sections).toBe(1);
      expect(result.stats.points).toBe(1);
      expect(result.stats.details).toBe(1);
      expect(result.stats.images).toBe(2); // 1 imagem + 1 na galeria
      expect(result.stats.lists).toBe(1);
      expect(result.stats.galleries).toBe(1);
      expect(result.stats.quotes).toBe(1);
      expect(result.stats.links).toBe(1);
      expect(result.stats.boxes).toBe(1);
    });
  });

  describe('geração de relatório', () => {
    test('deve gerar relatório para validação válida', () => {
      const validTxt = `
[Site]
Nome: Site

[Branding]
Logo: /logo.svg

[SEO]
Titulo: SEO

[Capa]
Titulo: Capa
`;

      const result = validator.validateStructure(validTxt);
      const report = validator.generateReport(result);
      
      expect(report).toContain('✅ Estrutura hierárquica: Válida');
      expect(report).toContain('Capítulos: 0');
    });

    test('deve gerar relatório para validação inválida', () => {
      const invalidTxt = `
[Capa]
Titulo: Capa
`;

      const result = validator.validateStructure(invalidTxt);
      const report = validator.generateReport(result);
      
      expect(report).toContain('❌ Estrutura hierárquica: Inválida');
      expect(report).toContain('Bloco obrigatório ausente: [Site]');
    });
  });
});
