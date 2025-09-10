<template>
  <header class="br-header no-shadow no-shadow mb-0 pb-0" id="header" data-sticky="data-sticky">
    <div class="container-lg">
      <div class="header-top">
        <div class="header-logo"><img src="/images/guia-mudanca-clima-logo.svg" alt="logo" /><span
            class="br-divider vertical"
                        aria-label="A marca conta com um logotipo em forma de um livro aberto com a página da frente fazendo referência a bandeira do Brasil, com um quarta de circulo no canto superior esquerdo na cor azul, seguido de um quarto do losangulo amarelo da bandeira do Brasil, sobre essa parte temos em uma diagonal do canto direito ruperior para o caonta esquerdo inferior três icones minimalistas, um floco de neve branco, uma núvem com risquinhos abaixo indicando chuva e uma estrela de oito pontas com um circulo com bordas vazadas no meio fazendo referencia a um sol, por fim temos, em seguida uma pequena parte verde, fechando assim a ideia da bandeira. Essa página fica sobrepondo uma pagina vermelha. Fechando assim a ideia de um livro entreaberto. Do lado direito do livro temos a parte tipografica da marca. Primeiro em duas linhas com as palavras Guia De, logo abaixo a palavra Mudanças e na linha abaixo a palavra Climáticas, formando a frase Guia de Mudanças Climáticas."></span>
          <div class="header-sign">Ministério da Saúde</div>
        </div>
        <div class="header-actions">
          <div class="header-links dropdown respo-hidder-a">
            <!-- <button class="br-button circle small" type="button" data-toggle="dropdown"
              aria-label="Abrir Acesso Rápido"><i class="fas fa-ellipsis-v" aria-hidden="true"></i>
            </button> -->
            <div class="br-list-a">
                <a class="br-item" href="javascript:void(0)">Ajuda</a><a class="br-item"
                href="javascript:void(0)">Dicionário de Termos</a><a class="br-item" href="javascript:void(0)">Regras de Uso</a>

            </div>
          </div>
          <span class="br-divider vertical mx-half mx-sm-1 respo-hidder-a"></span>
          <div class="header-search-trigger">
            <button class="br-button circle" type="button" aria-label="Abrir Busca" data-toggle="search"
              data-target=".header-search"><i class="fas fa-search" aria-hidden="true"></i>
            </button>
          </div>
          <div class="header-login">
            <div class="header-sign-in">
              <button class="br-sign-in small" type="button" data-trigger="login"><i class="fas fa-user"
                  aria-hidden="true"></i><span class="d-sm-inline">Entrar</span>
              </button>
            </div>
            <div class="header-avatar"></div>
          </div>
        </div>
      </div>
      <div class="header-bottom">
        <div class="header-menu">
          <div class="header-menu-trigger" id="header-navigation">
            <button class="br-button small circle" type="button" aria-label="Menu"
              id="navigation" @click="emit('toggle-sidebar')"><i class="fas fa-bars" aria-hidden="true"></i>
            </button>
          </div>
          <div class="header-info">
            <div class="header-title">Guia de Mudanças Climáticas</div>
            <!-- <div class="header-subtitle">Subtítulo do Header</div> -->
          </div>
        </div>
        <div class="header-search" id="main-searchbox">
          <div class="br-input has-icon">
            <label for="searchbox">Texto da pesquisa</label>
            <input id="searchbox" type="text" placeholder="O que você procura?" />
            <button class="br-button circle small laranja" type="button" aria-label="Pesquisar"><i
                class="fas fa-search" aria-hidden="true"></i>
            </button>
          </div>
          <button class="br-button circle search-close ml-1" type="button" aria-label="Fechar Busca"
            data-dismiss="search"><i class="fas fa-times" aria-hidden="true"></i>
          </button>
        </div>
      </div>
      <span class="header-line-separator"></span>
      <div class="bred-page d-flex pt-4">
        <div class="row">
          <div class="col">
            <div class="row">
              <div class="col-md-12">
                <nav class="br-breadcrumb">
                  <ol class="crumb-list pl-0 ml-0" role="list">
                    <li class="crumb home"><a class="br-button circle" href="javascript:void(0)"><span
                          class="sr-only">Página inicial</span><i class="fas fa-home"></i></a></li>
                    <!-- <li class="crumb"><i class="icon fas fa-chevron-right"></i><a href="javascript:void(0)">Tela
                      Anterior</a>
                    </li>
                    <li class="crumb"><i class="icon fas fa-chevron-right"></i><a href="javascript:void(0)">Tela
                      Anterior2</a>
                    </li>
                    <li class="crumb"><i class="icon fas fa-chevron-right"></i><a href="javascript:void(0)">Tela
                      Anterior3</a>
                    </li>
                    <li class="crumb"><i class="icon fas fa-chevron-right"></i><a href="javascript:void(0)">Tela
                      Anterior4</a>
                    </li> -->
                    <li class="crumb" data-active="active"><i class="icon fas fa-chevron-right"></i><span tabindex="0"
                        aria-current="page">Início</span>
                    </li>
                  </ol>
                </nav>
                <h1>Início</h1>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
const emit = defineEmits(['toggle-sidebar']);
</script>

<style scoped>
/* Header specific styles here */
</style>