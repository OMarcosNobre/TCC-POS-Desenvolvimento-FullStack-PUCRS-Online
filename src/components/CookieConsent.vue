<template>
  <div v-if="showCookieBar" class="br-cookiebar-custom fixed-bottom p-3 bg-pure-0 shadow-lg">
    <div class="container-lg d-flex flex-column flex-md-row align-items-center justify-content-between">
      <p class="br-message text-small mb-3 mb-md-0 me-md-3">
        Nós utilizamos cookies essenciais e tecnologias semelhantes de acordo com a nossa <a href="https://www.ibge.gov.br/acesso-informacao/acoes-e-programas/politica-de-privacidade.html" target="_blank" rel="noopener noreferrer" class="br-link">Política de Privacidade</a> e, ao continuar navegando, você concorda com estas condições.
      </p>
      <div class="d-flex flex-column flex-sm-row">
        <button class="br-button secondary small mb-2 mb-sm-0 me-sm-3" type="button" @click="rejectCookies">
          REJEITAR
        </button>
        <button class="br-button primary small" type="button" @click="acceptCookies">
          PROSSEGUIR
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import analyticsService, { consentStatus } from '../services/analyticsService';

const COOKIE_CONSENT_KEY = 'cookie_consent_status'; // Chave atualizada para refletir o status
const showCookieBar = ref(false);

onMounted(() => {
  const currentConsent = localStorage.getItem(COOKIE_CONSENT_KEY);
  // Exibe a barra se o consentimento não foi dado ou foi rejeitado
  if (currentConsent !== 'accepted') {
    showCookieBar.value = true;
  }
  // Garante que o estado reativo do analyticsService esteja sincronizado
  if (currentConsent) {
    consentStatus.value = currentConsent;
  }
});

const acceptCookies = () => {
  analyticsService.setConsent('accepted');
  showCookieBar.value = false;
};

const rejectCookies = () => {
  analyticsService.setConsent('rejected');
  showCookieBar.value = false;
};
</script>

<style scoped>
.br-cookiebar-custom {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 1000; /* Garante que esteja acima de outros conteúdos */
  border-top: 1px solid var(--color-secondary-05);
  padding-top: var(--spacing-scale-2x);
  padding-bottom: var(--spacing-scale-2x);
}
.br-cookiebar-custom .br-message {
  color: var(--color-secondary-08);
}
.br-cookiebar-custom .br-link {
  color: var(--color-primary-default);
}

/* Ajustes para mobile */
@media (max-width: 575px) {
  .br-cookiebar-custom .container-lg {
    flex-direction: column;
    align-items: stretch;
  }
  .br-cookiebar-custom .br-message {
    margin-right: 0 !important;
    margin-bottom: var(--spacing-scale-base) !important;
    text-align: center;
  }
  .br-cookiebar-custom .d-flex.flex-column.flex-sm-row {
    width: 100%;
  }
  .br-cookiebar-custom .br-button {
    width: 100%;
    margin-right: 0 !important;
    margin-bottom: var(--spacing-scale-half) !important;
  }
  .br-cookiebar-custom .br-button:last-child {
    margin-bottom: 0 !important;
  }
}
</style>
