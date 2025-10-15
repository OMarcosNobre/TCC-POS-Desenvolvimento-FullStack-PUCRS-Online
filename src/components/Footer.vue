<template>
  <footer id="br-footer" class="br-footer">
    <div class="container-lg">
      <div class="d-sm-block">
        <div class="row align-items-end justify-content-between pt-0 pb-5">
          <a href="https://www.saude.gov.br" target="_blank" rel="noopener noreferrer"
            class="logo-footer-gov col assigns text-center text-md-right">
            <!-- Marca normal -->
            <img class="footer-logo normal-logo" src="/images/Nova-marca-Gov+Saude-Ago-25-colorida-padrao.png"
              alt="Ministério da Saúde" />

            <!-- Marca alto contraste -->
            <img class="footer-logo high-contrast-logo" src="/images/Nova-marca-Gov+Saude-Ago-25-mono-branca.png"
              alt="Ministério da Saúde - Alto Contraste" />
          </a>
        </div>
      </div>
    </div>
    <div class="orange w-100 p-0 m-0">
      <div class="info">
        <div class="text-down-01 text-medium py-2">
          Todo o conteúdo deste site está publicado sob a licença <strong><a rel="license" href="https://creativecommons.org/licenses/by-nd/3.0/deed.pt_BR">Creative Commons Atribuição-SemDerivações 3.0 Não Adaptada</a>.
          </strong>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
// Lógica de alto contraste pode ser compartilhada com Header se necessário
</script>

<style scoped>
.footer-logo {
  height: 48px;
  width: auto;
  object-fit: contain;
}

/* Esconder marca de alto contraste por padrão */
.high-contrast-logo {
  display: none;
}

/* Mostrar marca de alto contraste quando o tema for ativado */
[data-theme="high-contrast"] .normal-logo {
  display: none;
}

[data-theme="high-contrast"] .high-contrast-logo {
  display: block;
}

/* Responsividade - Centralizar em mobile */
@media (max-width: 767.98px) {
  .text-right.text-md-center {
    text-align: center !important;
  }
  
  .assigns {
    display: flex;
    justify-content: center;
  }
  
  .ml-4 {
    margin-left: 0 !important;
  }
}
</style>
