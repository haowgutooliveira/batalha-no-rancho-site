<script setup>
import { negocio } from '../../data/negocio.js'
// Tabela "o que está incluso": benefícios e segurança de cada item, sem nenhum valor em reais.
// O valor do jogo é passado pela equipe no WhatsApp; o tempo extra é combinado na hora e nunca é prometido aqui.
</script>

<template>
  <table class="price">
    <caption class="sr-only">O que está incluso no jogo</caption>
    <tbody>
      <tr>
        <th scope="row">Está incluso</th>
        <td>
          <ul class="incluso__itens">
            <li v-for="b in negocio.beneficios" :key="b.item"><strong>{{ b.item }}:</strong> {{ b.texto }}</li>
          </ul>
        </td>
      </tr>
      <tr><th scope="row">Segurança</th><td>Máscara, pescoceira, colete e macacão protegem você do início ao fim. Todos jogam com a mesma pressão do marcador, mais baixa que a normal.</td></tr>
      <tr><th scope="row">Duração</th><td>Cerca de {{ negocio.duracaoMin }} minutos por jogo.</td></tr>
      <tr><th scope="row">Estacionamento e entrada</th><td>Não cobramos estacionamento nem entrada</td></tr>
      <tr><th scope="row">Recarga (opcional)</th><td>Quer continuar atirando? A recarga de {{ negocio.recarga.tiros }} tiros é cobrada à parte.</td></tr>
    </tbody>
  </table>
</template>
