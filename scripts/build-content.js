import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TxtToNewJsonConverter } from '../src/services/convert-txt-to-json.js';
import { TxtValidator } from './validate-txt.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function buildContent() {
  console.log('🚀 Iniciando build de conteúdo...');
  
  const txtDir = path.join(__dirname, '../datatxt');
  const jsonDir = path.join(__dirname, '../public/data');
  
  // Verificar se a pasta data-txt existe
  if (!fs.existsSync(txtDir)) {
    console.log('📁 Criando pasta datatxt...');
    fs.mkdirSync(txtDir, { recursive: true });
  }
  
  // Verificar se há arquivos TXT
  const txtFiles = fs.readdirSync(txtDir).filter(file => file.endsWith('.txt'));
  
  if (txtFiles.length === 0) {
    console.log('ℹ️  Nenhum arquivo TXT encontrado em datatxt/');
    console.log('💡 Dica: Coloque seus arquivos .txt na pasta datatxt/');
    return;
  }
  
  console.log(`📄 Arquivos TXT encontrados: ${txtFiles.join(', ')}`);
  
    // Processar cada arquivo TXT
  for (const txtFile of txtFiles) {
    const txtPath = path.join(txtDir, txtFile);
    const jsonFileName = 'conteudo-app.json';
    const jsonPath = path.join(jsonDir, jsonFileName);
    
    console.log(`\n🔄 Processando: ${txtFile} → ${jsonFileName}`);
    
    try {
      // 1. VALIDAÇÃO
      console.log('🔍 Validando estrutura TXT...');
      const validator = new TxtValidator();
      const txtContent = fs.readFileSync(txtPath, 'utf8');
      const validationResult = validator.validateStructure(txtContent);
      
      if (!validationResult.isValid) {
        console.error('❌ Erros de validação encontrados:');
        validationResult.errors.forEach(error => console.error(`   - ${error}`));
        console.error('\n💡 Corrija os erros antes de prosseguir com o build.');
        process.exit(1);
      }
      
      // 2. CONVERSÃO (após validação bem-sucedida)
      console.log('🔄 Convertendo TXT para JSON...');
      const converter = new TxtToNewJsonConverter();
      const jsonData = converter.parseTxtContent(txtContent);
      
      // 3. SALVAR JSON
      fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2));
      console.log(`✅ JSON gerado: ${jsonPath}`);
      
      // 4. ESTATÍSTICAS DETALHADAS
      console.log('📊 Estatísticas de validação:');
      console.log(`   - Capítulos: ${validationResult.stats.chapters}`);
      console.log(`   - Seções: ${validationResult.stats.sections}`);
      console.log(`   - Pontos: ${validationResult.stats.points}`);
      console.log(`   - Detalhes: ${validationResult.stats.details}`);
      console.log(`   - Imagens: ${validationResult.stats.images}`);
      console.log(`   - Listas: ${validationResult.stats.lists}`);
      console.log(`   - Galerias: ${validationResult.stats.galleries}`);
      console.log(`   - Citações: ${validationResult.stats.quotes}`);
      console.log(`   - Links: ${validationResult.stats.links}`);
      console.log(`   - Quadros: ${validationResult.stats.boxes}`);
      
      // Avisos (se houver)
      if (validationResult.warnings.length > 0) {
        console.log('\n⚠️  Avisos:');
        validationResult.warnings.forEach(warning => console.log(`   - ${warning}`));
      }
      
    } catch (error) {
      console.error(`❌ Erro ao processar ${txtFile}:`, error.message);
      process.exit(1);
    }
  }
  
  console.log('\n🎉 Build de conteúdo concluído!');
}

// Executar se chamado diretamente
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  buildContent();
}

export { buildContent };
