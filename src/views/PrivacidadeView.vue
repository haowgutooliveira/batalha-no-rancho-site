<script setup>
import { useSeo } from '../composables/useSeo.js'
useSeo({ titulo: 'Política de privacidade | Batalha no Rancho', descricao: 'Como o site do Batalha no Rancho trata dados, cookies e medição.', caminho: '/privacidade' })
</script>

<template>
  <section class="secao">
    <div class="container texto">
      <h1>Política de privacidade</h1>
      <p>Quando você faz uma reserva pelo botão do site, pedimos seu nome e seu WhatsApp, além do dia, do número de pessoas, das idades de menores e de como você chegou ao site (por exemplo, o anúncio). Usamos esses dados só para falar com você sobre a reserva e para saber quais campanhas trazem clientes. Eles ficam guardados no Supabase, serviço de banco de dados que atua como nosso operador, e só a equipe do Batalha no Rancho tem acesso. Você aceita isso marcando a caixa antes de enviar.</p>
      <h2>Seus direitos</h2>
      <p>Você pode pedir a correção ou a exclusão dos seus dados quando quiser, chamando a equipe pelo WhatsApp informado no rodapé.</p>
      <h2>Cookies e medição</h2>
      <p>O Google Tag Manager é carregado em todas as visitas: ele é o gerenciador das nossas ferramentas de medição e pode registrar dados básicos de navegação, como páginas visitadas e cliques nos botões de reserva. Já o Google Analytics e o Pixel da Meta só são carregados se você aceitar no aviso exibido na primeira visita. Se recusar, esses dois não são carregados. Você pode limpar a escolha apagando os dados do site no navegador.</p>
      <h2>WhatsApp</h2>
      <p>A conversa com a equipe acontece no WhatsApp, que tem a própria política de privacidade. Para a reserva, a mensagem leva só o necessário: dia, número de pessoas e idades de menores.</p>
      <h2>Contato</h2>
      <p>Dúvidas sobre dados pessoais? Fale com a equipe pelo WhatsApp informado no rodapé.</p>
    </div>
  </section>
</template>
