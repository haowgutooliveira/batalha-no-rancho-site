<script setup>
import { useSeo } from '../composables/useSeo.js'
useSeo({ titulo: 'Política de privacidade | Batalha no Rancho', descricao: 'Como o site do Batalha no Rancho trata dados, cookies e medição.', caminho: '/privacidade' })
</script>

<template>
  <section class="secao">
    <div class="container texto">
      <h1>Política de privacidade</h1>
      <p>Este site não tem cadastro nem formulário. Quando você usa o botão de reserva, ele só monta uma mensagem de texto e abre o WhatsApp. Nada do que você escolhe é guardado por nós no site.</p>
      <h2>Cookies e medição</h2>
      <p>O Google Tag Manager é carregado em todas as visitas: ele é o gerenciador das nossas ferramentas de medição e pode registrar dados básicos de navegação, como páginas visitadas e cliques nos botões de reserva. Já o Google Analytics e o Pixel da Meta só são carregados se você aceitar no aviso exibido na primeira visita. Se recusar, esses dois não são carregados. Você pode limpar a escolha apagando os dados do site no navegador.</p>
      <h2>WhatsApp</h2>
      <p>A conversa com a equipe acontece no WhatsApp, que tem a própria política de privacidade. Informamos apenas o necessário para a reserva: dia, número de pessoas e idades de menores.</p>
      <h2>Contato</h2>
      <p>Dúvidas sobre dados pessoais? Fale com a equipe pelo WhatsApp informado no rodapé.</p>
    </div>
  </section>
</template>
