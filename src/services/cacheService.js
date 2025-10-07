// Cache Service para otimizar carregamento de dados
import { ref } from 'vue'

class CacheService {
  constructor() {
    this.cache = new Map()
    this.maxAge = 5 * 60 * 1000 // 5 minutos em milissegundos
  }

  // Adicionar item ao cache
  set(key, data) {
    const cacheItem = {
      data,
      timestamp: Date.now()
    }
    this.cache.set(key, cacheItem)
    return data
  }

  // Obter item do cache
  get(key) {
    const cacheItem = this.cache.get(key)
    
    if (!cacheItem) {
      return null
    }

    // Verificar se o cache expirou
    const isExpired = Date.now() - cacheItem.timestamp > this.maxAge
    
    if (isExpired) {
      this.cache.delete(key)
      return null
    }

    return cacheItem.data
  }

  // Limpar cache específico
  delete(key) {
    return this.cache.delete(key)
  }

  // Limpar todo o cache
  clear() {
    this.cache.clear()
  }

  // Verificar se existe no cache
  has(key) {
    const cacheItem = this.cache.get(key)
    if (!cacheItem) return false
    
    const isExpired = Date.now() - cacheItem.timestamp > this.maxAge
    if (isExpired) {
      this.cache.delete(key)
      return false
    }
    
    return true
  }

  // Obter tamanho do cache
  size() {
    return this.cache.size
  }
}

// Instância global do cache
const cacheService = new CacheService()

export default cacheService
