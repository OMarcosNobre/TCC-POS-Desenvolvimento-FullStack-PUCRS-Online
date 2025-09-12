import { ref } from 'vue'

// Estado global do conteúdo
const guiaData = ref(null)
const loading = ref(false)
const error = ref(null)

// Carregar dados do JSON
export const loadGuiaData = async () => {
  if (guiaData.value) return guiaData.value // Já carregado
  
  loading.value = true
  error.value = null
  
  try {
    const response = await fetch('/data/base-clima-guia.json')
    if (!response.ok) {
      throw new Error(`Erro ao carregar dados: ${response.status}`)
    }
    guiaData.value = await response.json()
    return guiaData.value
  } catch (err) {
    error.value = err.message
    console.error('Erro ao carregar dados do guia:', err)
    throw err
  } finally {
    loading.value = false
  }
}

// Obter dados da capa
export const getCapaData = () => {
  return guiaData.value?.capa || null
}

// Obter todos os capítulos
export const getCapitulos = () => {
  return guiaData.value?.capitulos || []
}

// Obter capítulo por ID
export const getCapituloById = (id) => {
  return getCapitulos().find(cap => cap.id === id) || null
}

// Obter seção por IDs
export const getSecaoByIds = (capituloId, secaoId) => {
  const capitulo = getCapituloById(capituloId)
  if (!capitulo) return null
  
  return capitulo.secoes?.find(sec => sec.id === secaoId) || null
}

// Obter ponto por IDs
export const getPontoByIds = (capituloId, secaoId, pontoId) => {
  const secao = getSecaoByIds(capituloId, secaoId)
  if (!secao) return null
  
  return secao.pontos?.find(p => p.id === pontoId) || null
}

// Gerar estrutura de navegação para sidebar
export const getNavigationStructure = () => {
  const capitulos = getCapitulos()
  
  const structure = capitulos.map(capitulo => ({
    id: capitulo.id,
    titulo: capitulo.titulo,
    icone: capitulo.icone,
    children: capitulo.secoes?.map(secao => ({
      id: secao.id,
      titulo: secao.titulo,
      icone: secao.icone,
      children: secao.pontos?.map(ponto => ({
        id: ponto.id,
        titulo: ponto.titulo,
        icone: ponto.icone
      })) || []
    })) || []
  }))
  
  // Log detalhado para verificar a estrutura
  console.log('Estrutura de navegação gerada:')
  structure.forEach(capitulo => {
    console.log(`Capítulo: ${capitulo.titulo} (${capitulo.id})`)
    capitulo.children?.forEach(secao => {
      console.log(`  Seção: ${secao.titulo} (${secao.id}) - ${secao.children?.length || 0} pontos`)
      if (secao.children && secao.children.length > 0) {
        secao.children.forEach(ponto => {
          console.log(`    Ponto: ${ponto.titulo} (${ponto.id})`)
        })
      }
    })
  })
  return structure
}

// Utilitário para gerar breadcrumbs
export const generateBreadcrumbs = (capituloId, secaoId, pontoId) => {
  const breadcrumbs = []

  if (capituloId) {
    const capitulo = getCapituloById(capituloId)
    if (capitulo) {
      breadcrumbs.push({
        title: capitulo.titulo,
        to: `/capitulo/${capituloId}`
      })
    }
  }

  if (secaoId) {
    const secao = getSecaoByIds(capituloId, secaoId)
    if (secao) {
      breadcrumbs.push({
        title: secao.titulo,
        to: `/capitulo/${capituloId}/${secaoId}`
      })
    }
  }

  if (pontoId) {
    const ponto = getPontoByIds(capituloId, secaoId, pontoId)
    if (ponto) {
      breadcrumbs.push({
        title: ponto.titulo,
        to: `/capitulo/${capituloId}/${secaoId}/${pontoId}`
      })
    }
  }

  return breadcrumbs
}

export default {
  loadGuiaData,
  getCapaData,
  getCapitulos,
  getCapituloById,
  getSecaoByIds,
  getPontoByIds,
  getNavigationStructure,
  generateBreadcrumbs,
  loading,
  error
}