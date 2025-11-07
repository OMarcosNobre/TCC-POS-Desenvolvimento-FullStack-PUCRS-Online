// Service Worker para PWA do DATASUS Mini-Apps
const CACHE_NAME = 'datasus-mini-apps-v1.0.0';
const STATIC_CACHE = 'static-cache-v1';
const DYNAMIC_CACHE = 'dynamic-cache-v1';

// Arquivos para cache estático (instalação)
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/data/conteudo-app.json',
  '/images/favicon.png',
  '/images/logo-app.svg',
  '/images/logo-app-contraste.svg',
  '/images/pwa-icon-72.png',
  '/images/pwa-icon-96.png',
  '/images/pwa-icon-128.png',
  '/images/pwa-icon-144.png',
  '/images/pwa-icon-152.png',
  '/images/pwa-icon-192.png',
  '/images/pwa-icon-384.png',
  '/images/pwa-icon-512.png'
];

// Cache dinâmico para imagens de animais peçonhentos
const ANIMAL_IMAGES = [
  '/images/anima-peco/',
  '/images/icones-custom/',
  '/images/primeiros-socorros/',
  '/images/partes-animais/'
];

// Estratégia: Cache First para assets estáticos, Network First para dados dinâmicos
self.addEventListener('install', (event) => {
  console.log('🔄 Service Worker: Instalando...');
  
  event.waitUntil(
    caches.open(STATIC_CACHE)
      .then((cache) => {
        console.log('📦 Service Worker: Cacheando assets estáticos');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('✅ Service Worker: Instalação concluída');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('❌ Service Worker: Erro na instalação:', error);
      })
  );
});

// Ativação - limpa caches antigos
self.addEventListener('activate', (event) => {
  console.log('🔄 Service Worker: Ativando...');
  
  event.waitUntil(
    caches.keys()
      .then((cacheNames) => {
        return Promise.all(
          cacheNames.map((cacheName) => {
            if (cacheName !== STATIC_CACHE && cacheName !== DYNAMIC_CACHE) {
              console.log('🗑️ Service Worker: Removendo cache antigo:', cacheName);
              return caches.delete(cacheName);
            }
          })
        );
      })
      .then(() => {
        console.log('✅ Service Worker: Ativação concluída');
        return self.clients.claim();
      })
  );
});

// Intercepta requisições
self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);

  // Ignora requisições para analytics e APIs externas
  if (url.origin !== self.location.origin) {
    return;
  }

  // Estratégia para diferentes tipos de recursos
  if (request.method === 'GET') {
    event.respondWith(handleFetch(request));
  }
});

async function handleFetch(request) {
  const url = new URL(request.url);
  
  try {
    // Para conteúdo JSON (dados do app) - Network First
    if (url.pathname.includes('/data/') && url.pathname.endsWith('.json')) {
      return await networkFirst(request);
    }
    
    // Para imagens - Cache First
    if (url.pathname.includes('/images/')) {
      return await cacheFirst(request);
    }
    
    // Para outros recursos - Network First com fallback
    return await networkFirst(request);
    
  } catch (error) {
    console.error('❌ Service Worker: Erro no fetch:', error);
    
    // Fallback para página offline
    if (request.destination === 'document') {
      const cache = await caches.open(STATIC_CACHE);
      const cached = await cache.match('/');
      return cached || new Response('Offline - Conteúdo não disponível', {
        status: 503,
        headers: { 'Content-Type': 'text/plain' }
      });
    }
    
    throw error;
  }
}

// Estratégia: Network First
async function networkFirst(request) {
  try {
    // Tenta buscar da rede primeiro
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      // Cache a resposta para uso futuro
      const cache = await caches.open(DYNAMIC_CACHE);
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    // Se a rede falhar, tenta do cache
    console.log('📴 Service Worker: Rede indisponível, usando cache:', request.url);
    const cache = await caches.open(DYNAMIC_CACHE);
    const cachedResponse = await cache.match(request);
    
    if (cachedResponse) {
      return cachedResponse;
    }
    
    throw error;
  }
}

// Estratégia: Cache First
async function cacheFirst(request) {
  const cache = await caches.open(STATIC_CACHE);
  const cachedResponse = await cache.match(request);
  
  if (cachedResponse) {
    return cachedResponse;
  }
  
  try {
    const networkResponse = await fetch(request);
    
    if (networkResponse.ok) {
      cache.put(request, networkResponse.clone());
    }
    
    return networkResponse;
  } catch (error) {
    // Se não conseguir buscar da rede e não tiver cache, retorna fallback
    if (request.destination === 'image') {
      return new Response(
        '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="0 0 200 200"><rect width="200" height="200" fill="#f0f0f0"/><text x="100" y="100" text-anchor="middle" dy=".3em" font-family="Arial" font-size="14" fill="#666">Imagem Offline</text></svg>',
        { headers: { 'Content-Type': 'image/svg+xml' } }
      );
    }
    
    throw error;
  }
}

// Mensagens do Service Worker
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

console.log('✅ Service Worker: Carregado e pronto');
