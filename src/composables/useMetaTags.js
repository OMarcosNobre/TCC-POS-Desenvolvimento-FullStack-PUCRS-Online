import { ref, onMounted, watch } from 'vue'
import metaService from '../services/metaService.js'

/**
 * Composable para gerenciar meta tags dinâmicas
 */
export function useMetaTags() {
  const metaTitle = ref('')
  const metaDescription = ref('')
  const metaImage = ref('')
  const metaUrl = ref('')
  const metaType = ref('website')
  const metaKeywords = ref('')

  // Inicializar o serviço de meta tags
  onMounted(async () => {
    try {
      await metaService.initialize()
      console.log('✅ useMetaTags: MetaService inicializado')
    } catch (error) {
      console.error('❌ useMetaTags: Erro ao inicializar MetaService:', error)
    }
  })

  /**
   * Atualiza as meta tags da página
   */
  const updateMetaTags = (options = {}) => {
    metaService.updateMetaTags(options)
    
    // Atualizar as refs locais
    if (options.title) metaTitle.value = options.title
    if (options.description) metaDescription.value = options.description
    if (options.image) metaImage.value = options.image
    if (options.url) metaUrl.value = options.url
    if (options.type) metaType.value = options.type
    if (options.keywords) metaKeywords.value = options.keywords
  }

  /**
   * Atualiza meta tags para uma página específica
   */
  const updatePageMeta = (pageData = {}) => {
    metaService.updatePageMeta(pageData)
    
    // Atualizar as refs locais
    if (pageData.titulo) metaTitle.value = pageData.titulo
    if (pageData.descricao) metaDescription.value = pageData.descricao
    if (pageData.imagem) metaImage.value = pageData.imagem
    if (pageData.url) metaUrl.value = pageData.url
    if (pageData.keywords) metaKeywords.value = pageData.keywords
  }

  /**
   * Reseta para as meta tags padrão do site
   */
  const resetMetaTags = () => {
    metaService.resetToDefault()
    
    // Resetar as refs locais
    metaTitle.value = ''
    metaDescription.value = ''
    metaImage.value = ''
    metaUrl.value = ''
    metaType.value = 'website'
    metaKeywords.value = ''
  }

  return {
    // Refs
    metaTitle,
    metaDescription,
    metaImage,
    metaUrl,
    metaType,
    metaKeywords,
    
    // Métodos
    updateMetaTags,
    updatePageMeta,
    resetMetaTags
  }
}

/**
 * Hook para usar meta tags em componentes de página
 */
export function usePageMeta(pageData = {}) {
  const { updatePageMeta, resetMetaTags } = useMetaTags()

  onMounted(() => {
    if (Object.keys(pageData).length > 0) {
      updatePageMeta(pageData)
    }
  })

  // Watch para atualizar meta tags quando pageData mudar
  watch(() => pageData, (newData) => {
    if (Object.keys(newData).length > 0) {
      updatePageMeta(newData)
    }
  }, { deep: true })

  // Resetar meta tags quando o componente for desmontado
  onUnmounted(() => {
    resetMetaTags()
  })

  return {
    updatePageMeta,
    resetMetaTags
  }
}
