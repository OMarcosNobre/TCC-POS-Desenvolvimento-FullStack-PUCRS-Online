import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

class TxtValidator {
  constructor() {
    this.errors = [];
    this.warnings = [];
    this.stats = {
      chapters: 0,
      sections: 0,
      points: 0,
      details: 0,
      images: 0,
      lists: 0,
      galleries: 0,
      quotes: 0,
      links: 0,
      boxes: 0
    };
  }

  validateStructure(txtContent) {
    this.errors = [];
    this.warnings = [];
    this.stats = {
      chapters: 0,
      sections: 0,
      points: 0,
      details: 0,
      images: 0,
      lists: 0,
      galleries: 0,
      quotes: 0,
      links: 0,
      boxes: 0
    };

    const lines = txtContent.split(/\r?\n/);
    let currentBlock = null;
    let currentChapter = null;
    let currentSection = null;
    let currentPonto = null;
    let currentDetalhe = null;
    
    const requiredBlocks = ['[Site]', '[Branding]', '[SEO]'];
    const foundBlocks = new Set();
    const chapterIds = new Set();
    const sectionIds = new Set();
    const pontoIds = new Set();
    const detalheIds = new Set();
    
    // Arrays para rastrear todos os elementos
    const allChapters = [];
    const allSections = [];
    const allPontos = [];
    const allDetalhes = [];

    let i = 0;
    while (i < lines.length) {
      const line = lines[i].trim();

      if (!line || line.startsWith('>>')) {
        i++;
        continue;
      }

      // Validação de blocos principais
      if (line.startsWith('[Site]')) {
        foundBlocks.add('[Site]');
        currentBlock = 'site';
      } else if (line.startsWith('[Branding]')) {
        foundBlocks.add('[Branding]');
        currentBlock = 'branding';
      } else if (line.startsWith('[SEO]')) {
        foundBlocks.add('[SEO]');
        currentBlock = 'seo';
      } else if (line.startsWith('[Capa]')) {
        currentBlock = 'capa';
      } else if (line.startsWith('[Capitulo]')) {
        this.stats.chapters++;
        currentChapter = { id: '', title: '' };
        allChapters.push(currentChapter);
        currentBlock = 'chapter';
        currentSection = null;
        currentPonto = null;
        currentDetalhe = null;
      } else if (line.startsWith('[Secao]')) {
        if (!currentChapter) {
          this.errors.push(`Seção encontrada sem capítulo pai na linha ${i + 1}`);
        }
        this.stats.sections++;
        currentSection = { id: '', title: '' };
        allSections.push(currentSection);
        currentBlock = 'section';
        currentPonto = null;
        currentDetalhe = null;
      } else if (line.startsWith('[Ponto]')) {
        if (!currentSection) {
          this.errors.push(`Ponto encontrado sem seção pai na linha ${i + 1}`);
        }
        this.stats.points++;
        currentPonto = { id: '', title: '' };
        allPontos.push(currentPonto);
        currentBlock = 'ponto';
        currentDetalhe = null;
      } else if (line.startsWith('[Detalhe]')) {
        if (!currentPonto) {
          this.errors.push(`Detalhe encontrado sem ponto pai na linha ${i + 1}`);
        }
        this.stats.details++;
        currentDetalhe = { id: '', title: '' };
        allDetalhes.push(currentDetalhe);
        currentBlock = 'detalhe';
      }

    // Validação de IDs únicos e obrigatórios
    if (line.startsWith('Id:')) {
      const id = line.replace('Id:', '').trim();
      if (currentChapter && currentBlock === 'chapter') {
        if (chapterIds.has(id)) {
          this.errors.push(`ID de capítulo duplicado: ${id}`);
        }
        chapterIds.add(id);
        currentChapter.id = id;
      } else if (currentSection && currentBlock === 'section') {
        if (sectionIds.has(id)) {
          this.errors.push(`ID de seção duplicado: ${id}`);
        }
        sectionIds.add(id);
        currentSection.id = id;
      } else if (currentPonto && currentBlock === 'ponto') {
        if (pontoIds.has(id)) {
          this.errors.push(`ID de ponto duplicado: ${id}`);
        }
        pontoIds.add(id);
        currentPonto.id = id;
      } else if (currentDetalhe && currentBlock === 'detalhe') {
        if (detalheIds.has(id)) {
          this.errors.push(`ID de detalhe duplicado: ${id}`);
        }
        detalheIds.add(id);
        currentDetalhe.id = id;
      }
    }

    // Validação de campos obrigatórios
    if (line.startsWith('Titulo:')) {
      const title = line.replace('Titulo:', '').trim();
      if (currentChapter && currentBlock === 'chapter') {
        currentChapter.title = title;
      } else if (currentSection && currentBlock === 'section') {
        currentSection.title = title;
      } else if (currentPonto && currentBlock === 'ponto') {
        currentPonto.title = title;
      } else if (currentDetalhe && currentBlock === 'detalhe') {
        currentDetalhe.title = title;
      }
      
      if (!title) {
        this.warnings.push(`Título vazio na linha ${i + 1}`);
      }
    }

    // Validação de ícone obrigatório
    if (line.startsWith('Icone:')) {
      const icone = line.replace('Icone:', '').trim();
      if (currentChapter && currentBlock === 'chapter') {
        currentChapter.icone = icone;
      } else if (currentSection && currentBlock === 'section') {
        currentSection.icone = icone;
      } else if (currentPonto && currentBlock === 'ponto') {
        currentPonto.icone = icone;
      } else if (currentDetalhe && currentBlock === 'detalhe') {
        currentDetalhe.icone = icone;
      }
      
      if (!icone) {
        this.warnings.push(`Ícone vazio na linha ${i + 1}`);
      }
    }

      // Validação de imagens (Alt obrigatório)
      if (line.startsWith('Imagem:')) {
        this.stats.images++;
        const src = line.replace('Imagem:', '').trim();
        if (!src) {
          this.warnings.push(`Imagem sem caminho na linha ${i + 1}`);
        }
        
        // Verifica se próxima linha é Alt:
        let hasAlt = false;
        let j = i + 1;
        while (j < lines.length && j < i + 5) {
          const nextLine = lines[j].trim();
          if (nextLine.startsWith('Alt:')) {
            hasAlt = true;
            const altText = nextLine.replace('Alt:', '').trim();
            if (!altText) {
              this.errors.push(`Alt vazio para imagem na linha ${j + 1}`);
            }
            break;
          }
          if (nextLine.startsWith('[') || /^[a-zA-Z_]+:/.test(nextLine)) {
            break;
          }
          j++;
        }
        
        if (!hasAlt) {
          this.errors.push(`Imagem sem atributo Alt na linha ${i + 1}`);
        }
      }

      // Contagem de outros elementos
      if (line.startsWith('[Galeria]')) this.stats.galleries++;
      if (line.startsWith('Aspas:')) this.stats.quotes++;
      if (line.startsWith('TituloLink:')) this.stats.links++;
      if (line.startsWith('[Quadro]')) this.stats.boxes++;
      if (line.startsWith('Lista:')) this.stats.lists++;

      i++;
    }

    // Validação de blocos obrigatórios
    for (const requiredBlock of requiredBlocks) {
      if (!foundBlocks.has(requiredBlock)) {
        this.errors.push(`Bloco obrigatório ausente: ${requiredBlock}`);
      }
    }

    // Validação de IDs obrigatórios - verifica todos os elementos
    allChapters.forEach((chapter, index) => {
      if (!chapter.id) {
        this.errors.push(`Capítulo ${index + 1} sem ID obrigatório`);
      }
      if (!chapter.title) {
        this.errors.push(`Capítulo ${index + 1} sem Título obrigatório`);
      }
      if (!chapter.icone) {
        this.errors.push(`Capítulo ${index + 1} sem Ícone obrigatório`);
      }
    });
    
    allSections.forEach((section, index) => {
      if (!section.id) {
        this.errors.push(`Seção ${index + 1} sem ID obrigatório`);
      }
      if (!section.title) {
        this.errors.push(`Seção ${index + 1} sem Título obrigatório`);
      }
      if (!section.icone) {
        this.errors.push(`Seção ${index + 1} sem Ícone obrigatório`);
      }
    });
    
    allPontos.forEach((ponto, index) => {
      if (!ponto.id) {
        this.errors.push(`Ponto ${index + 1} sem ID obrigatório`);
      }
      if (!ponto.title) {
        this.errors.push(`Ponto ${index + 1} sem Título obrigatório`);
      }
      if (!ponto.icone) {
        this.errors.push(`Ponto ${index + 1} sem Ícone obrigatório`);
      }
    });
    
    allDetalhes.forEach((detalhe, index) => {
      if (!detalhe.id) {
        this.errors.push(`Detalhe ${index + 1} sem ID obrigatório`);
      }
      if (!detalhe.title) {
        this.errors.push(`Detalhe ${index + 1} sem Título obrigatório`);
      }
      if (!detalhe.icone) {
        this.errors.push(`Detalhe ${index + 1} sem Ícone obrigatório`);
      }
    });

    // Validação de estrutura mínima
    if (this.stats.chapters === 0) {
      this.warnings.push('Nenhum capítulo encontrado no conteúdo');
    }

    return {
      isValid: this.errors.length === 0,
      errors: this.errors,
      warnings: this.warnings,
      stats: this.stats
    };
  }

  generateReport(validationResult) {
    const report = [];
    
    report.push('📋 RELATÓRIO DE VALIDAÇÃO');
    report.push('='.repeat(50));
    
    if (validationResult.isValid) {
      report.push('✅ Estrutura hierárquica: Válida');
    } else {
      report.push('❌ Estrutura hierárquica: Inválida');
    }
    
    report.push(`📊 Estatísticas:`);
    report.push(`   - Capítulos: ${validationResult.stats.chapters}`);
    report.push(`   - Seções: ${validationResult.stats.sections}`);
    report.push(`   - Pontos: ${validationResult.stats.points}`);
    report.push(`   - Detalhes: ${validationResult.stats.details}`);
    report.push(`   - Imagens: ${validationResult.stats.images}`);
    report.push(`   - Listas: ${validationResult.stats.lists}`);
    report.push(`   - Galerias: ${validationResult.stats.galleries}`);
    report.push(`   - Citações: ${validationResult.stats.quotes}`);
    report.push(`   - Links: ${validationResult.stats.links}`);
    report.push(`   - Quadros: ${validationResult.stats.boxes}`);
    
    if (validationResult.warnings.length > 0) {
      report.push(`\n⚠️  Avisos (${validationResult.warnings.length}):`);
      validationResult.warnings.forEach(warning => {
        report.push(`   - ${warning}`);
      });
    }
    
    if (validationResult.errors.length > 0) {
      report.push(`\n❌ Erros (${validationResult.errors.length}):`);
      validationResult.errors.forEach(error => {
        report.push(`   - ${error}`);
      });
    }
    
    return report.join('\n');
  }
}

// Função principal para executar a validação
async function validateTxtFile() {
  const args = process.argv.slice(2);
  const txtFilePath = args[0] || path.join(__dirname, '../datatxt/guia-base.txt');

  try {
    console.log(`🔍 Validando arquivo: ${txtFilePath}`);
    
    if (!fs.existsSync(txtFilePath)) {
      console.error(`❌ Arquivo não encontrado: ${txtFilePath}`);
      process.exit(1);
    }

    const txtContent = fs.readFileSync(txtFilePath, 'utf8');
    const validator = new TxtValidator();
    const validationResult = validator.validateStructure(txtContent);
    
    console.log(validator.generateReport(validationResult));
    
    if (!validationResult.isValid) {
      console.error('\n❌ Validação falhou. Corrija os erros antes de prosseguir.');
      process.exit(1);
    } else if (validationResult.warnings.length > 0) {
      console.log('\n⚠️  Validação concluída com avisos. Verifique as recomendações.');
    } else {
      console.log('\n✅ Validação concluída com sucesso!');
    }
    
  } catch (error) {
    console.error('❌ Erro durante a validação:', error.message);
    process.exit(1);
  }
}

// Executar se chamado diretamente
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  validateTxtFile();
}

export { TxtValidator, validateTxtFile };
