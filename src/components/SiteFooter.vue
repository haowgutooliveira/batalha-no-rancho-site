<script setup>
import { negocio } from '../data/negocio.js'
import logo from '../assets/icone-horizontal.svg'
</script>

<template>
  <footer class="rodape">
    <div class="container rodape__grade">
      <div>
        <img class="rodape__logo" :src="logo" alt="Batalha no Rancho" width="156" height="52" />
        <p>{{ negocio.endereco.fazenda }}<br />{{ negocio.endereco.linha }}<br />{{ negocio.endereco.cidade }}</p>
        <p>Sexta a domingo, feriados e férias, das 10h às 16h</p>
      </div>
      <div>
        <h2>Site</h2>
        <ul>
          <li><RouterLink to="/incluso-e-regras">Incluso e regras</RouterLink></li>
          <li><RouterLink to="/como-chegar">Como chegar</RouterLink></li>
          <li><RouterLink to="/blog">Blog</RouterLink></li>
          <li><RouterLink to="/sobre">Sobre</RouterLink></li>
        </ul>
      </div>
      <div>
        <h2>Contato</h2>
        <p>WhatsApp: {{ negocio.whatsappTexto }}</p>
        <ul>
          <li><a :href="negocio.instagram" target="_blank" rel="noopener">Instagram @batalha_no_rancho</a></li>
          <li><RouterLink to="/privacidade">Privacidade</RouterLink></li>
        </ul>
      </div>
    </div>
  </footer>
</template>
