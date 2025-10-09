<template>
  <div class="sitemap-manager">
    <div class="container">
      <h2>Gerenciador de Sitemap</h2>
      
      <div class="stats-section">
        <h3>Estatísticas do Sitemap</h3>
        <div class="stats-grid">
          <div class="stat-card">
            <div class="stat-value">{{ stats.totalUrls || 0 }}</div>
            <div class="stat-label">Total de URLs</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ stats.lastGenerated ? 'Atualizado' : 'Não gerado' }}</div>
            <div class="stat-label">Status</div>
          </div>
          <div class="stat-card">
            <div class="stat-value">{{ stats.urlsByPriority?.['1.0'] || 0 }}</div>
            <div class="stat-label">Prioridade Alta</div>
          </div>
        </div>
      </div>

      <div class="actions-section">
        <h3>Ações</h3>
        <div class="action-buttons">
          <button @click="generateSitemap" class="btn btn-primary" :disabled="loading">
            {{ loading ? 'Gerando...' : 'Gerar Sitemap' }}
          </button>
          <button @click="downloadSitemapXML" class="btn btn-secondary" :disabled="loading">
            Baixar XML
          </button>
          <button @click="downloadSitemapTxt" class="btn btn-secondary" :disabled="loading">
            Baixar TXT
          </button>
          <button @click="forceUpdate" class="btn btn-warning" :disabled="loading">
            Forçar Atualização
          </button>
        </div>
      </div>

      <div class="preview-section" v-if="sitemapXml">
        <h3>Prévia do Sitemap XML</h3>
        <pre class="xml-preview">{{ sitemapXml }}</pre>
      </div>

      <div class="urls-section" v-if="urls.length > 0">
        <h3>URLs Incluídas</h3>
        <div class="urls-list">
          <div v-for="url in urls" :key="url.loc" class="url-item">
            <div class="url-loc">{{ url.loc }}</div>
            <div class="url-meta">
              <span class="priority">Prioridade: {{ url.priority }}</span>
              <span class="frequency">Frequência: {{ url.changefreq }}</span>
              <span class="lastmod">Última mod: {{ url.lastmod }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import sitemapService from '../services/sitemapService.js'

const loading = ref(false)
const stats = ref({})
const urls = ref([])
const sitemapXml = ref('')

const loadStats = async () => {
  try {
    stats.value = await sitemapService.getSitemapStats()
    urls.value = await sitemapService.generateSitemap()
  } catch (error) {
    console.error('Erro ao carregar estatísticas:', error)
  }
}

const generateSitemap = async () => {
  loading.value = true
  try {
    await sitemapService.forceUpdate()
    await loadStats()
    alert('Sitemap gerado com sucesso!')
  } catch (error) {
    console.error('Erro ao gerar sitemap:', error)
    alert('Erro ao gerar sitemap')
  } finally {
    loading.value = false
  }
}

const downloadSitemapXML = async () => {
  loading.value = true
  try {
    const xml = await sitemapService.generateSitemapXML()
    sitemapXml.value = xml
    
    // Criar blob para download
    const blob = new Blob([xml], { type: 'application/xml' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'sitemap.xml'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Erro ao gerar XML:', error)
    alert('Erro ao gerar XML do sitemap')
  } finally {
    loading.value = false
  }
}

const downloadSitemapTxt = async () => {
  loading.value = true
  try {
    const txt = await sitemapService.generateSitemapTxt()
    
    // Criar blob para download
    const blob = new Blob([txt], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'sitemap.txt'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  } catch (error) {
    console.error('Erro ao gerar TXT:', error)
    alert('Erro ao gerar TXT do sitemap')
  } finally {
    loading.value = false
  }
}

const forceUpdate = async () => {
  loading.value = true
  try {
    await sitemapService.forceUpdate()
    await loadStats()
    alert('Sitemap atualizado com sucesso!')
  } catch (error) {
    console.error('Erro ao forçar atualização:', error)
    alert('Erro ao atualizar sitemap')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  loadStats()
})
</script>

<style scoped>
.sitemap-manager {
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
}

.container {
  background: white;
  border-radius: 8px;
  padding: 2rem;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
}

h2 {
  color: #1351b4;
  margin-bottom: 2rem;
  border-bottom: 2px solid #1351b4;
  padding-bottom: 0.5rem;
}

h3 {
  color: #333;
  margin-bottom: 1rem;
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin-bottom: 2rem;
}

.stat-card {
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
}

.stat-value {
  font-size: 2rem;
  font-weight: bold;
  color: #1351b4;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: #666;
  font-size: 0.9rem;
}

.action-buttons {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  margin-bottom: 2rem;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: 500;
  transition: background-color 0.2s;
}

.btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-primary {
  background-color: #1351b4;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #0d3a8c;
}

.btn-secondary {
  background-color: #6c757d;
  color: white;
}

.btn-secondary:hover:not(:disabled) {
  background-color: #545b62;
}

.btn-warning {
  background-color: #ffc107;
  color: #212529;
}

.btn-warning:hover:not(:disabled) {
  background-color: #e0a800;
}

.xml-preview {
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  padding: 1rem;
  max-height: 300px;
  overflow: auto;
  font-family: 'Courier New', monospace;
  font-size: 0.8rem;
  white-space: pre-wrap;
}

.urls-list {
  max-height: 400px;
  overflow-y: auto;
}

.url-item {
  background: #f8f9fa;
  border: 1px solid #dee2e6;
  border-radius: 4px;
  padding: 1rem;
  margin-bottom: 0.5rem;
}

.url-loc {
  font-weight: 500;
  color: #1351b4;
  margin-bottom: 0.5rem;
  word-break: break-all;
}

.url-meta {
  display: flex;
  gap: 1rem;
  font-size: 0.8rem;
  color: #666;
}

.url-meta span {
  background: #e9ecef;
  padding: 0.25rem 0.5rem;
  border-radius: 3px;
}

@media (max-width: 768px) {
  .sitemap-manager {
    padding: 1rem;
  }
  
  .action-buttons {
    flex-direction: column;
  }
  
  .url-meta {
    flex-direction: column;
    gap: 0.5rem;
  }
}
</style>
