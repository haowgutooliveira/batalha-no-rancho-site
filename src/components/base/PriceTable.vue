<script setup>
import { negocio, valorGrupo, fmtReais } from '../../data/negocio.js'
defineProps({ semValor: { type: Boolean, default: false } }) // esconde a linha "Valor" quando o preço já aparece em destaque ao lado
const exemplos = [2, 4, 8]
</script>

<template>
  <table class="price">
    <caption class="sr-only">Quanto custa e o que está incluso</caption>
    <tbody>
      <tr v-if="!semValor"><th scope="row">Valor</th><td><strong class="price__big">{{ fmtReais(negocio.preco) }}</strong> por pessoa</td></tr>
      <tr><th scope="row">Está incluso</th><td>{{ negocio.inclui.join(', ') }}</td></tr>
      <tr><th scope="row">Duração</th><td>Cerca de {{ negocio.duracaoMin }} minutos. Se não houver outro jogo na sequência, o tempo é livre até acabarem as bolinhas de todos.</td></tr>
      <tr><th scope="row">Estacionamento e entrada</th><td>Sem cobrança</td></tr>
      <tr><th scope="row">Recarga (opcional)</th><td>{{ fmtReais(negocio.recarga.valor) }} por {{ negocio.recarga.bolinhas }} bolinhas</td></tr>
      <tr><th scope="row">Pacote ou taxa extra</th><td>Sem pacote e sem taxa. Sem sinal para reservar.</td></tr>
      <tr>
        <th scope="row">Quanto fica</th>
        <td>
          <ul class="price__exemplos">
            <li v-for="n in exemplos" :key="n">{{ n }} pessoas: <strong>{{ fmtReais(valorGrupo(n)) }}</strong></li>
          </ul>
        </td>
      </tr>
    </tbody>
  </table>
</template>
