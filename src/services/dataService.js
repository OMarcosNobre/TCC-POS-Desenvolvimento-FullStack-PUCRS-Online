// Serviço para carregar dados do JSON público
const DATA_URL = '/data/guia-clima-conteudo.json';

class DataService {
  constructor() {
    this.cache = null;
    this.loading = false;
  }

  async loadData() {
    if (this.cache) {
      return this.cache;
    }

    if (this.loading) {
      // Se já está carregando, aguarda o carregamento atual
      return new Promise((resolve) => {
        const checkCache = () => {
          if (this.cache) {
            resolve(this.cache);
          } else {
            setTimeout(checkCache, 100);
          }
        };
        checkCache();
      });
    }

    this.loading = true;
    
    try {
      const response = await fetch(DATA_URL);
      
      if (!response.ok) {
        throw new Error(`Erro ao carregar dados: ${response.status} ${response.statusText}`);
      }
      
      this.cache = await response.json();
      return this.cache;
    } catch (error) {
      console.error('Erro no DataService:', error);
      throw error;
    } finally {
      this.loading = false;
    }
  }

  // Métodos para acessar dados específicos
  async getAppInfo() {
    const data = await this.loadData();
    return data.appInfo;
  }

  async getHomeData() {
    const data = await this.loadData();
    return data.home;
  }

  async getMenuItems() {
    const data = await this.loadData();
    return data.menu || [];
  }

  async getSection(slug) {
    const data = await this.loadData();
    return data.secoes[slug] || null;
  }

  async getAllSections() {
    const data = await this.loadData();
    return data.secoes || {};
  }

  // Método para limpar cache (útil durante desenvolvimento)
  clearCache() {
    this.cache = null;
    this.loading = false;
  }

  // Método para forçar recarregamento dos dados
  async reloadData() {
    this.clearCache();
    return await this.loadData();
  }
}

// Exportar uma instância singleton
export const dataService = new DataService();
