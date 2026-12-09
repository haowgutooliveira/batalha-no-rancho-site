// Feriados nacionais que caem em dia de semana e abrem o jogo.
// Confirme com a operação antes de cada temporada. Feriados municipais de
// Campos do Jordão ou dias sem jogo entram em `diasFechados` / `feriados`.
export const feriados = [
  { data: '2026-12-25', nome: 'Natal' },
  { data: '2027-01-01', nome: 'Confraternização Universal' },
  { data: '2027-03-26', nome: 'Sexta-feira Santa' },
  { data: '2027-04-21', nome: 'Tiradentes' },
  { data: '2027-05-01', nome: 'Dia do Trabalho' },
  { data: '2027-09-07', nome: 'Independência do Brasil' },
  { data: '2027-10-12', nome: 'Nossa Senhora Aparecida' },
  { data: '2027-11-02', nome: 'Finados' },
  { data: '2027-11-15', nome: 'Proclamação da República' },
  { data: '2027-11-20', nome: 'Consciência Negra' },
  { data: '2027-12-25', nome: 'Natal' },
]

// Datas em que NÃO haverá jogo, mesmo sendo sábado, domingo ou feriado (YYYY-MM-DD).
export const diasFechados = []

// Pontos facultativos (Carnaval, Corpus Christi): não entram até a operação confirmar.
export const aConfirmar = [
  { data: '2027-02-08', nome: 'Carnaval (segunda)' },
  { data: '2027-02-09', nome: 'Carnaval (terça)' },
  { data: '2027-05-27', nome: 'Corpus Christi' },
]
