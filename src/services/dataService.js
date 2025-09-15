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

// Função de busca no conteúdo do guia
export const searchContent = (searchTerm) => {
  if (!searchTerm || !guiaData.value) return [];

  const term = searchTerm.toLowerCase().trim();
  const results = [];

  // Buscar em capítulos
  guiaData.value.capitulos.forEach(capitulo => {
    let capituloMatch = false;
    const capituloResults = [];

    // Buscar no título do capítulo
    if (capitulo.titulo && capitulo.titulo.toLowerCase().includes(term)) {
      capituloMatch = true;
      capituloResults.push({
        type: 'capitulo',
        title: capitulo.titulo,
        content: `Título do capítulo: ${capitulo.titulo}`,
        link: `/${capitulo.slug}`,
        score: 3 // Alta relevância - título
      });
    }

    // Buscar no texto do capítulo
    if (capitulo.texto) {
      capitulo.texto.forEach((texto, index) => {
        if (texto.toLowerCase().includes(term)) {
          capituloMatch = true;
          const excerpt = texto.length > 150 ? texto.substring(0, 150) + '...' : texto;
          capituloResults.push({
            type: 'capitulo',
            title: capitulo.titulo,
            content: excerpt,
            link: `/${capitulo.slug}`,
            score: 2 // Média relevância - conteúdo
          });
        }
      });
    }

    // Buscar em seções
    if (capitulo.secoes) {
      capitulo.secoes.forEach(secao => {
        let secaoMatch = false;
        const secaoResults = [];

        // Título da seção
        if (secao.titulo && secao.titulo.toLowerCase().includes(term)) {
          secaoMatch = true;
          secaoResults.push({
            type: 'secao',
            title: secao.titulo,
            content: `Seção: ${secao.titulo} (Capítulo: ${capitulo.titulo})`,
            link: `/${capitulo.slug}/${secao.slug}`,
            score: 3
          });
        }

        // Texto da seção
        if (secao.texto) {
          secao.texto.forEach(texto => {
            if (texto.toLowerCase().includes(term)) {
              secaoMatch = true;
              const excerpt = texto.length > 150 ? texto.substring(0, 150) + '...' : texto;
              secaoResults.push({
                type: 'secao',
                title: secao.titulo,
                content: excerpt,
                link: `/${capitulo.slug}/${secao.slug}`,
                score: 2
              });
            }
          });
        }

        // Listas da seção
        if (secao.listas) {
          secao.listas.forEach(lista => {
            if (lista.titulo && lista.titulo.toLowerCase().includes(term)) {
              secaoMatch = true;
              secaoResults.push({
                type: 'secao',
                title: secao.titulo,
                content: `Lista: ${lista.titulo}`,
                link: `/${capitulo.slug}/${secao.slug}`,
                score: 2
              });
            }

            if (lista.itens) {
              lista.itens.forEach(item => {
                if (item.toLowerCase().includes(term)) {
                  secaoMatch = true;
                  const excerpt = item.length > 150 ? item.substring(0, 150) + '...' : item;
                  secaoResults.push({
                    type: 'secao',
                    title: secao.titulo,
                    content: `Item da lista: ${excerpt}`,
                    link: `/${capitulo.slug}/${secao.slug}`,
                    score: 1
                  });
                }
              });
            }
          });
        }

        // Pontos da seção
        if (secao.pontos) {
          secao.pontos.forEach(ponto => {
            let pontoMatch = false;

            // Título do ponto
            if (ponto.titulo && ponto.titulo.toLowerCase().includes(term)) {
              pontoMatch = true;
              secaoResults.push({
                type: 'ponto',
                title: ponto.titulo,
                content: `Ponto: ${ponto.titulo} (Seção: ${secao.titulo})`,
                link: `/${capitulo.slug}/${secao.slug}/${ponto.slug}`,
                score: 3
              });
            }

            // Texto do ponto
            if (ponto.texto) {
              ponto.texto.forEach(texto => {
                if (texto.toLowerCase().includes(term)) {
                  pontoMatch = true;
                  const excerpt = texto.length > 150 ? texto.substring(0, 150) + '...' : texto;
                  secaoResults.push({
                    type: 'ponto',
                    title: ponto.titulo,
                    content: excerpt,
                    link: `/${capitulo.slug}/${secao.slug}/${ponto.slug}`,
                    score: 2
                  });
                }
              });
            }

            // Listas do ponto
            if (ponto.listas) {
              ponto.listas.forEach(lista => {
                if (lista.titulo && lista.titulo.toLowerCase().includes(term)) {
                  pontoMatch = true;
                  secaoResults.push({
                    type: 'ponto',
                    title: ponto.titulo,
                    content: `Lista: ${lista.titulo}`,
                    link: `/${capitulo.slug}/${secao.slug}/${ponto.slug}`,
                    score: 2
                  });
                }

                if (lista.itens) {
                  lista.itens.forEach(item => {
                    if (item.toLowerCase().includes(term)) {
                      pontoMatch = true;
                      const excerpt = item.length > 150 ? item.substring(0, 150) + '...' : item;
                      secaoResults.push({
                        type: 'ponto',
                        title: ponto.titulo,
                        content: `Item da lista: ${excerpt}`,
                        link: `/${capitulo.slug}/${secao.slug}/${ponto.slug}`,
                        score: 1
                      });
                    }
                  });
                }
              });
            }

            if (pontoMatch) {
              secaoMatch = true;
            }
          });
        }

        if (secaoMatch) {
          capituloMatch = true;
          capituloResults.push(...secaoResults);
        }
      });
    }

    if (capituloMatch) {
      results.push(...capituloResults);
    }
  });

  // Ordenar por relevância (score mais alto primeiro)
  return results.sort((a, b) => b.score - a.score);
};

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
  searchContent,
  loading,
  error
}
