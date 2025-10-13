<template>
  <div v-if="showCookieBar" class="br-cookiebar-custom fixed-bottom p-3 py-4 bg-pure-0 shadow-lg">
    <div class="container-lg d-flex flex-column flex-md-row align-items-center justify-content-between">
      <p class="br-message text-small mb-3 mb-md-0 mr-4 me-md-3">
        <span>
          Para melhorar a sua experiência na plataforma e prover serviços personalizados, utilizamos cookies. Ao
          aceitar, você terá acesso a todas as funcionalidades do site.
          <strong>Se clicar em "Rejeitar Cookies", os cookies que não forem estritamente necessários serão desativados.
          </strong>
          Saiba mais em nossa <a href="https://www.gov.br/pt-br/termos-de-uso" target="_blank" rel="noopener noreferrer"
            class="br-link">Decalaração de Cookies</a>
        </span>
      </p>
      <div class="d-flex flex-column flex-sm-row">
        <button class="br-button secondary small mb-2 mr-4 mb-sm-0 me-sm-3" type="button" @click="rejectCookies">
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
  z-index: 1040; /* Garante que esteja acima de outros conteúdos */
  border-top: 1px solid var(--color-secondary-05);
  padding-top: var(--spacing-scale-2x);
  padding-bottom: var(--spacing-scale-2x);
}
.br-cookiebar-custom .br-message {
  display: block;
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
