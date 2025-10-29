import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { TxtToNewJsonConverter } from '../src/services/convert-txt-to-json.js';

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
      const converter = new TxtToNewJsonConverter();
      const txtContent = fs.readFileSync(txtPath, 'utf8');
      const jsonData = converter.parseTxtContent(txtContent);
      
      // Salvar JSON
      fs.writeFileSync(jsonPath, JSON.stringify(jsonData, null, 2));
      console.log(`✅ JSON gerado: ${jsonPath}`);
      
      // Estatísticas
      console.log('📊 Estatísticas:');
      console.log(`   - Capítulos: ${jsonData.capitulos.length}`);
      console.log(`   - Seções: ${jsonData.capitulos.reduce((acc, cap) => acc + (cap.secoes?.length || 0), 0)}`);
      console.log(`   - Pontos: ${jsonData.capitulos.reduce((acc, cap) => acc + (cap.secoes?.reduce((secAcc, sec) => secAcc + (sec.pontos?.length || 0), 0) || 0), 0)}`);
      
    } catch (error) {
      console.error(`❌ Erro ao processar ${txtFile}:`, error.message);
    }
  }
  
  console.log('\n🎉 Build de conteúdo concluído!');
}

// Executar se chamado diretamente
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  buildContent();
}

export { buildContent };
