import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TxtValidator } from '../../scripts/validate-txt.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

describe('Pipeline de Integração', () => {
  const testDataDir = path.join(__dirname, '../test-data');
  const validTxtPath = path.join(testDataDir, 'valid-structure.txt');
  const invalidTxtPath = path.join(testDataDir, 'invalid-structure.txt');

  beforeAll(() => {
    // Criar diretório de dados de teste se não existir
    if (!fs.existsSync(testDataDir)) {
      fs.mkdirSync(testDataDir, { recursive: true });
    }

    // Criar arquivo TXT válido para teste
    const validTxtContent = `
[Site]
Nome: Site de Teste
Descricao: Descrição do site de teste
Url: https://teste.com

[Branding]
Logo: /images/logo-test.svg
LogoContraste: /images/logo-test-contraste.svg
Favicon: /images/favicon-test.png

[SEO]
Titulo: Título SEO de Teste
Descricao: Descrição SEO de teste
AnalyticsId: G-TEST123
GoogleTagManager: GTM-TEST123
Keywords: teste, validação, pipeline

[Capa]
Titulo: Página Inicial de Teste
Texto: Bem-vindo ao site de teste
Imagem: /images/test-image.png
Alt: Imagem de teste

[Capitulo]
Id: cap-test-1
Titulo: Capítulo de Teste 1
Icone: fas fa-test
Texto: Conteúdo do capítulo de teste

[Secao]
Id: sec-test-1
Titulo: Seção de Teste 1
Icone: fas fa-test
Texto: Conteúdo da seção de teste

[Ponto]
Id: ponto-test-1
Titulo: Ponto de Teste 1
Icone: fas fa-test
Texto: Conteúdo do ponto de teste

[Detalhe]
Id: det-test-1
Titulo: Detalhe de Teste 1
Icone: fas fa-test
Descricao: Descrição do detalhe
Texto: Conteúdo do detalhe de teste
`;

    // Criar arquivo TXT inválido para teste
    const invalidTxtContent = `
[Capa]
Titulo: Capa sem blocos obrigatórios
Imagem: /images/test.png
Texto: Imagem sem alt

[Secao]
Id: sec-invalid
Titulo: Seção sem capítulo pai
`;

    fs.writeFileSync(validTxtPath, validTxtContent);
    fs.writeFileSync(invalidTxtPath, invalidTxtContent);
  });

  afterAll(() => {
    // Limpar arquivos de teste
    if (fs.existsSync(validTxtPath)) {
      fs.unlinkSync(validTxtPath);
    }
    if (fs.existsSync(invalidTxtPath)) {
      fs.unlinkSync(invalidTxtPath);
    }
  });

  describe('Validação de TXT', () => {
    test('deve validar arquivo TXT válido com sucesso', () => {
      const txtContent = fs.readFileSync(validTxtPath, 'utf8');
      const validator = new TxtValidator();
      const result = validator.validateStructure(txtContent);

      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
      expect(result.stats.chapters).toBe(1);
      expect(result.stats.sections).toBe(1);
      expect(result.stats.points).toBe(1);
      expect(result.stats.details).toBe(1);
    });

    test('deve detectar erros em arquivo TXT inválido', () => {
      const txtContent = fs.readFileSync(invalidTxtPath, 'utf8');
      const validator = new TxtValidator();
      const result = validator.validateStructure(txtContent);

      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(result.errors).toContain('Bloco obrigatório ausente: [Site]');
      expect(result.errors).toContain('Bloco obrigatório ausente: [Branding]');
      expect(result.errors).toContain('Bloco obrigatório ausente: [SEO]');
      expect(result.errors).toContain('Imagem sem atributo Alt na linha 4');
      expect(result.errors.join('|')).toContain('Seção encontrada sem capítulo pai');
    });
  });

  describe('Pipeline completo', () => {
    test('deve gerar relatório detalhado para validação válida', () => {
      const txtContent = fs.readFileSync(validTxtPath, 'utf8');
      const validator = new TxtValidator();
      const result = validator.validateStructure(txtContent);
      const report = validator.generateReport(result);

      expect(report).toContain('✅ Estrutura hierárquica: Válida');
      expect(report).toContain('Capítulos: 1');
      expect(report).toContain('Seções: 1');
      expect(report).toContain('Pontos: 1');
      expect(report).toContain('Detalhes: 1');
      expect(report).toContain('Imagens: 1');
    });

    test('deve gerar relatório detalhado para validação inválida', () => {
      const txtContent = fs.readFileSync(invalidTxtPath, 'utf8');
      const validator = new TxtValidator();
      const result = validator.validateStructure(txtContent);
      const report = validator.generateReport(result);

      expect(report).toContain('❌ Estrutura hierárquica: Inválida');
      expect(report).toContain('Erros');
    });
  });

  describe('Validação de campos obrigatórios', () => {
    test('deve validar campos obrigatórios do Site', () => {
      const txtContent = fs.readFileSync(validTxtPath, 'utf8');
      const validator = new TxtValidator();
      const result = validator.validateStructure(txtContent);

      expect(result.isValid).toBe(true);
      // Verifica que os blocos obrigatórios estão presentes
      expect(result.errors).not.toContain(expect.stringContaining('[Site]'));
      expect(result.errors).not.toContain(expect.stringContaining('[Branding]'));
      expect(result.errors).not.toContain(expect.stringContaining('[SEO]'));
    });

    test('deve validar que imagens têm atributo Alt', () => {
      const txtContent = fs.readFileSync(validTxtPath, 'utf8');
      const validator = new TxtValidator();
      const result = validator.validateStructure(txtContent);

      // Verifica que não há erros de Alt
      const altErrors = result.errors.filter(error => 
        error.includes('Alt') || error.includes('alt')
      );
      expect(altErrors).toHaveLength(0);
    });
  });
});

describe('Testes de performance', () => {
  test('deve validar arquivo grande em tempo razoável', () => {
    // Criar um arquivo TXT grande para teste de performance
    let largeTxtContent = `
[Site]
Nome: Site Grande
Descricao: Descrição
Url: https://teste.com

[Branding]
Logo: /logo.svg

[SEO]
Titulo: SEO

[Capa]
Titulo: Capa
`;

    // Adicionar muitos capítulos
    for (let i = 1; i <= 50; i++) {
      largeTxtContent += `
[Capitulo]
Id: cap-${i}
Titulo: Capítulo ${i}
Icone: fas fa-test
Texto: Conteúdo do capítulo ${i}

[Secao]
Id: sec-${i}
Titulo: Seção ${i}
Icone: fas fa-test
Texto: Conteúdo da seção ${i}

[Ponto]
Id: ponto-${i}
Titulo: Ponto ${i}
Icone: fas fa-test
Texto: Conteúdo do ponto ${i}
`;
    }

    const validator = new TxtValidator();
    
    // Medir tempo de execução
    const startTime = Date.now();
    const result = validator.validateStructure(largeTxtContent);
    const endTime = Date.now();
    const executionTime = endTime - startTime;

    expect(result.isValid).toBe(true);
    expect(result.stats.chapters).toBe(50);
    expect(result.stats.sections).toBe(50);
    expect(result.stats.points).toBe(50);
    
    // Verificar que a validação é performática (menos de 1 segundo para 50 capítulos)
    expect(executionTime).toBeLessThan(1000);
  });
});
