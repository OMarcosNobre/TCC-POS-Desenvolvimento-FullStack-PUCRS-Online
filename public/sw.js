// Service Worker para Guia de Mudanças Climáticas
const CACHE_NAME = 'guia-clima-v1.0.2'
const urlsToCache = [
  '/',
  '/index.html',
  '/src/main.js',
  '/src/assets/styles.css',
  '/images/logo-app.svg',
  '/images/favicon.png',
  '/data/guia-clima-base.json'
]

// Instalação do Service Worker
self.addEventListener('install', (event) => {
  console.log('🔄 Service Worker: Instalando...')
  
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('✅ Service Worker: Cache aberto')
        return cache.addAll(urlsToCache)
      })
      .then(() => {
        console.log('✅ Service Worker: Todos os recursos em cache')
        return self.skipWaiting()
      })
      .catch((error) => {
        console.error('❌ Service Worker: Erro ao fazer cache', error)
      })
  )
})

// Ativação do Service Worker
self.addEventListener('activate', (event) => {
  console.log('🔄 Service Worker: Ativando...')
  
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames.map((cacheName) => {
          if (cacheName !== CACHE_NAME) {
            console.log('🗑️ Service Worker: Removendo cache antigo', cacheName)
            return caches.delete(cacheName)
          }
        })
      )
    }).then(() => {
      console.log('✅ Service Worker: Pronto para controlar clients')
      return self.clients.claim()
    })
  )
})

// Interceptação de requisições
self.addEventListener('fetch', (event) => {
  // Ignora requisições que não são GET
  if (event.request.method !== 'GET') return

  // Ignora requisições de analytics e monitoramento
  if (event.request.url.includes('google-analytics') || 
      event.request.url.includes('gtag')) {
    return
  }

  event.respondWith(
    caches.match(event.request)
      .then((response) => {
        // Retorna do cache se encontrado
        if (response) {
          console.log('💾 Service Worker: Retornando do cache', event.request.url)
          return response
        }

        // Se não está no cache, faz a requisição
        return fetch(event.request)
          .then((response) => {
            // Verifica se a resposta é válida
            if (!response || response.status !== 200 || response.type !== 'basic') {
              return response
            }

            // Clona a resposta para adicionar ao cache
            const responseToCache = response.clone()

            caches.open(CACHE_NAME)
              .then((cache) => {
                // Adiciona apenas recursos importantes ao cache
                if (shouldCache(event.request.url)) {
                  cache.put(event.request, responseToCache)
                  console.log('📥 Service Worker: Adicionado ao cache', event.request.url)
                }
              })

            return response
          })
          .catch((error) => {
            console.error('❌ Service Worker: Erro na requisição', error)
            
            // Fallback para página offline
            if (event.request.destination === 'document') {
              return caches.match('/')
            }
            
            // Fallback genérico
            return new Response('Conteúdo offline não disponível', {
              status: 503,
              statusText: 'Service Unavailable',
              headers: new Headers({
                'Content-Type': 'text/plain'
              })
            })
          })
      })
  )
})

// Função para determinar quais recursos devem ser cacheados
function shouldCache(url) {
  const cacheablePatterns = [
    /\.css$/,
    /\.js$/,
    /\.svg$/,
    /\.png$/,
    /\.jpg$/,
    /\.json$/,
    /\/data\//,
    /\/images\//
  ]

  const nonCacheablePatterns = [
    /google-analytics/,
    /gtag/,
    /\/api\//
  ]

  // Não cachear URLs problemáticas
  if (nonCacheablePatterns.some(pattern => pattern.test(url))) {
    return false
  }

  // Cachear apenas recursos importantes
  return cacheablePatterns.some(pattern => pattern.test(url))
}

// Mensagens do Service Worker
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
})

console.log('🚀 Service Worker: Carregado e pronto')
