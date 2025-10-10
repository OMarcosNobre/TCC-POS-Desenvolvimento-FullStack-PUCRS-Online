import { ref } from 'vue'
import cacheService from './cacheService.js'
import { initConfigService } from './configService.js'

// Global state
export const guiaData = ref(null)
export const loading = ref(false)
export const error = ref(null)

// Load data from the new JSON file with cache
export const loadGuiaData = async () => {
  const cacheKey = 'guia-clima-data'
  
  // Verificar cache primeiro
  const cachedData = cacheService.get(cacheKey)
  if (cachedData) {
    guiaData.value = cachedData
    initConfigService(cachedData); // Initialize config with cached data
    return guiaData.value
  }
  
  if (guiaData.value) return guiaData.value;
  
  loading.value = true;
  error.value = null;
  
  try {
    const response = await fetch('/data/conteudo-app.json'); // <-- Arquivo principal
    if (!response.ok) {
      throw new Error(`Erro ao carregar dados: ${response.status}`);
    }
    guiaData.value = await response.json();
    
    // Initialize config service with the loaded data
    initConfigService(guiaData.value);

    // Salvar no cache
    cacheService.set(cacheKey, guiaData.value)
    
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

  const ponto = secao.pontos?.find(p => p.slug === pontoSlug) || null;
  
  // Adicionar informações do contexto para breadcrumbs
  if (ponto) {
    const capitulo = getCapituloBySlug(capituloSlug);
    ponto.capituloTitulo = capitulo?.titulo;
    ponto.secaoTitulo = secao?.titulo;
  }
  
  return ponto;
}

export const getDetalheBySlugs = (capituloSlug, secaoSlug, pontoSlug, detalheSlug) => {
  const ponto = getPontoBySlugs(capituloSlug, secaoSlug, pontoSlug);
  if (!ponto || !ponto.detalhes) return null;

  return ponto.detalhes?.find(d => d.slug === detalheSlug) || null;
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

// Função de busca no conteúdo do guia (atualizada para nova estrutura)
export const searchContent = (searchTerm) => {
  if (!searchTerm || !guiaData.value) return [];

  const term = searchTerm.toLowerCase().trim();
  const results = [];

  // Função auxiliar para buscar em conteúdo sequencial
  const searchInConteudo = (conteudo, context) => {
    const conteudoResults = [];
    
    conteudo.forEach(item => {
      switch (item.tipo) {
        case 'texto':
          item.dados.forEach(paragrafo => {
            if (paragrafo.toLowerCase().includes(term)) {
              const excerpt = paragrafo.length > 150 ? paragrafo.substring(0, 150) + '...' : paragrafo;
              conteudoResults.push({
                ...context,
                content: excerpt,
                score: 2 // Média relevância - conteúdo
              });
            }
          });
          break;
          
        case 'lista':
          // Título da lista
          if (item.dados.titulo && item.dados.titulo.toLowerCase().includes(term)) {
            conteudoResults.push({
              ...context,
              content: `Lista: ${item.dados.titulo}`,
              score: 2
            });
          }
          
          // Itens da lista
          item.dados.itens.forEach(itemTexto => {
            if (itemTexto.toLowerCase().includes(term)) {
              const excerpt = itemTexto.length > 150 ? itemTexto.substring(0, 150) + '...' : itemTexto;
              conteudoResults.push({
                ...context,
                content: `Item da lista: ${excerpt}`,
                score: 1
              });
            }
          });
          break;
          
        case 'aspas':
          if (item.dados.toLowerCase().includes(term)) {
            const excerpt = item.dados.length > 150 ? item.dados.substring(0, 150) + '...' : item.dados;
            conteudoResults.push({
              ...context,
              content: `Citação: ${excerpt}`,
              score: 2
            });
          }
          break;
          
        case 'link':
          if (item.dados.titulo && item.dados.titulo.toLowerCase().includes(term)) {
            conteudoResults.push({
              ...context,
              content: `Link: ${item.dados.titulo}`,
              score: 2
            });
          }
          break;
      }
    });
    
    return conteudoResults;
  };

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

    // Buscar no conteúdo sequencial do capítulo
    if (capitulo.conteudo && capitulo.conteudo.length > 0) {
      const conteudoResults = searchInConteudo(capitulo.conteudo, {
        type: 'capitulo',
        title: capitulo.titulo,
        link: `/${capitulo.slug}`
      });
      
      if (conteudoResults.length > 0) {
        capituloMatch = true;
        capituloResults.push(...conteudoResults);
      }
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

        // Buscar no conteúdo sequencial da seção
        if (secao.conteudo && secao.conteudo.length > 0) {
          const conteudoResults = searchInConteudo(secao.conteudo, {
            type: 'secao',
            title: secao.titulo,
            link: `/${capitulo.slug}/${secao.slug}`
          });
          
          if (conteudoResults.length > 0) {
            secaoMatch = true;
            secaoResults.push(...conteudoResults);
          }
        }

        // Buscar em pontos
        if (secao.pontos) {
          secao.pontos.forEach(ponto => {
            let pontoMatch = false;
            const pontoResults = [];

            // Título do ponto
            if (ponto.titulo && ponto.titulo.toLowerCase().includes(term)) {
              pontoMatch = true;
              pontoResults.push({
                type: 'ponto',
                title: ponto.titulo,
                content: `Ponto: ${ponto.titulo} (Seção: ${secao.titulo})`,
                link: `/${capitulo.slug}/${secao.slug}/${ponto.slug}`,
                score: 3
              });
            }

            // Buscar no conteúdo sequencial do ponto
            if (ponto.conteudo && ponto.conteudo.length > 0) {
              const conteudoResults = searchInConteudo(ponto.conteudo, {
                type: 'ponto',
                title: ponto.titulo,
                link: `/${capitulo.slug}/${secao.slug}/${ponto.slug}`
              });
              
              if (conteudoResults.length > 0) {
                pontoMatch = true;
                pontoResults.push(...conteudoResults);
              }
            }

            if (pontoMatch) {
              secaoMatch = true;
              secaoResults.push(...pontoResults);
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
