# Spec: whatsapp-business (fix)
Data: 24/12/2026

## Contexto
A operação criou um WhatsApp Business para o Batalha no Rancho. Os botões de reserva e o número
exibido no site ainda apontavam para o número antigo (pessoal).

## Fluxo do usuário
Sem mudança: escolhe dia e pessoas, informa contato, o lead é gravado e o WhatsApp abre, agora
na conversa do número business `+55 12 98810-2319`.

## Decisões de design
- O número antigo sai do site por completo (não fica como contato secundário).
- Fonte única continua sendo `src/data/negocio.js`.
- Exemplos de formulário e do guia de componentes usam um número fictício, `(12) 99999-9999`.
- Materiais de tráfego, cópia da landing e protótipos fora do repositório também foram atualizados.

## Tarefas
- [x] [CF-01] `negocio.whatsapp` é `5512988102319`. Testes: `negocio.spec.js`
- [x] [CF-02] O site exibe `+55 12 98810-2319`. Testes: `views.spec.js`, `seletor.spec.js`
- [x] [CI-01] Popup bloqueado: o link alternativo aponta para o número novo. Testes: `seletor.spec.js` (CI-05)
