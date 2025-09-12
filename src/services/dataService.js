import { ref } from 'vue'

// Global state
const guiaData = ref(null)
const loading = ref(false)
const error = ref(null)

// Load data from the new JSON file
export const loadGuiaData = async () => {
  if (guiaData.value) return guiaData.value;
  
  loading.value = true;
  error.value = null;
  
  try {
    const response = await fetch('/data/guia-clima-base.json'); // <-- Changed file
    if (!response.ok) {
      throw new Error(`Erro ao carregar dados: ${response.status}`);
    }
    guiaData.value = await response.json();
    return guiaData.value;
  } catch (err) {
    error.value = err.message;
    console.error('Erro ao carregar dados do guia:', err);
    throw err;
  } finally {
    loading.value = false;
  }
}

// --- Getters for general data ---
export const getCapaData = () => {
  return guiaData.value?.capa || null;
}

export const getCapitulos = () => {
  return guiaData.value?.capitulos || [];
}

// --- New functions to get content by SLUG ---

export const getCapituloBySlug = (capituloSlug) => {
  return getCapitulos().find(c => c.slug === capituloSlug) || null;
}

export const getSecaoBySlugs = (capituloSlug, secaoSlug) => {
  const capitulo = getCapituloBySlug(capituloSlug);
  if (!capitulo) return null;
  
  return capitulo.secoes?.find(s => s.slug === secaoSlug) || null;
}

export const getPontoBySlugs = (capituloSlug, secaoSlug, pontoSlug) => {
  const secao = getSecaoBySlugs(capituloSlug, secaoSlug);
  if (!secao) return null;

  return secao.pontos?.find(p => p.slug === pontoSlug) || null;
}


// --- Navigation and Breadcrumb helpers ---

// getNavigationStructure does not need to change much, as it just restructures the data.
// The components using it will be responsible for creating links with slugs.
export const getNavigationStructure = () => {
  const capitulos = getCapitulos();
  
  return capitulos.map(capitulo => ({
    ...capitulo, // Pass all data including id, slug, titulo, icone
    children: capitulo.secoes?.map(secao => ({
      ...secao,
      children: secao.pontos?.map(ponto => ({
        ...ponto
      })) || []
    })) || []
  }));
}

// generateBreadcrumbs now works with slugs
export const generateBreadcrumbs = (capituloSlug, secaoSlug, pontoSlug) => {
  const breadcrumbs = [];

  if (capituloSlug) {
    const capitulo = getCapituloBySlug(capituloSlug);
    if (capitulo) {
      breadcrumbs.push({
        title: capitulo.titulo,
        to: `/${capitulo.slug}`
      });
    }
  }

  if (capituloSlug && secaoSlug) {
    const secao = getSecaoBySlugs(capituloSlug, secaoSlug);
    if (secao) {
      breadcrumbs.push({
        title: secao.titulo,
        to: `/${capituloSlug}/${secao.slug}`
      });
    }
  }

  if (capituloSlug && secaoSlug && pontoSlug) {
    const ponto = getPontoBySlugs(capituloSlug, secaoSlug, pontoSlug);
    if (ponto) {
      breadcrumbs.push({
        title: ponto.titulo,
        to: `/${capituloSlug}/${secaoSlug}/${ponto.slug}`
      });
    }
  }

  return breadcrumbs;
}

// Export all public functions
export default {
  loadGuiaData,
  getCapaData,
  getCapitulos,
  getCapituloBySlug,
  getSecaoBySlugs,
  getPontoBySlugs,
  getNavigationStructure,
  generateBreadcrumbs,
  loading,
  error
}
