<script setup>
import { negocio } from '../data/negocio.js'
</script>

<template>
  <footer class="rodape">
    <div class="container rodape__grade">
      <div>
        <h2>Batalha no Rancho</h2>
        <p>{{ negocio.endereco.fazenda }}<br />{{ negocio.endereco.linha }}<br />{{ negocio.endereco.cidade }}</p>
        <p>Sábados, domingos e feriados, das 9h às 17h</p>
      </div>
      <div>
        <h2>Site</h2>
        <ul>
          <li><RouterLink to="/preco-e-regras">Preço e regras</RouterLink></li>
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
