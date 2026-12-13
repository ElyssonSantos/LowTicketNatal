import { OneMinuteChallenge } from '../types/game';

/**
 * 10 desafios de 1 minuto extraídos do PDF "Desafio-de-Um-Minuto.pdf".
 */
export const ONE_MINUTE_CHALLENGES: OneMinuteChallenge[] = [
  {
    id: 1,
    title: 'Pirâmide de Copos',
    materials: '6 copos descartáveis ou plásticos.',
    objective: 'Monte uma pirâmide com 6 copos (base de 3, meio de 2 e topo de 1) e desmonte de volta em uma única pilha.',
    successCondition: 'Desmontar totalmente em uma pilha sem deixar nenhum copo cair antes dos 60s.',
  },
  {
    id: 2,
    title: 'Meia Recheada',
    materials: 'Papel e caneta (ou digitação/fala rápida supervisionada).',
    objective: 'Escreva 8 coisas diferentes que cabem dentro de uma meia de Natal.',
    successCondition: 'Completar 8 itens plausíveis e legíveis dentro de 1 minuto.',
  },
  {
    id: 3,
    title: 'Rena às Cegas',
    materials: 'Papel, caneta e venda (ou olhos fechados).',
    objective: 'Desenhe uma rena de olhos fechados, incluindo focinho e duas galhadas.',
    successCondition: 'O desenho deve ter rosto, focinho e duas galhadas reconhecíveis pela família.',
  },
  {
    id: 4,
    title: 'Dez Nomes Sem Repetir',
    materials: 'Nenhum material necessário.',
    objective: 'Diga 10 nomes próprios de pessoas em voz alta sem repetir nenhum.',
    successCondition: 'Falar os 10 nomes distintos em sequência antes do tempo zerar.',
  },
  {
    id: 5,
    title: 'Quatro Dobras',
    materials: '1 folha de papel comum.',
    objective: 'Dobre uma folha ao meio 4 vezes seguidas e depois abra todas as dobras por completo.',
    successCondition: 'Concluir as 4 dobras e abrir a folha totalmente dentro dos 60 segundos.',
  },
  {
    id: 6,
    title: 'Cardápio da Ceia',
    materials: 'Papel e caneta.',
    objective: 'Escreva 5 comidas ou bebidas típicas da ceia que comecem com letras diferentes.',
    successCondition: 'Ter 5 comidas válidas com iniciais distintas ao final do minuto.',
  },
  {
    id: 7,
    title: 'Estrelas com a Mão Trocada',
    materials: 'Papel e caneta.',
    objective: 'Desenhe 6 estrelas de cinco pontas usando a mão que você menos usa.',
    successCondition: 'Completar 6 estrelas de cinco pontas reconhecíveis em até 60 segundos.',
  },
  {
    id: 8,
    title: 'Meses de Trás pra Frente',
    materials: 'Nenhum material necessário.',
    objective: 'Diga os 12 meses do ano de trás para a frente, começando por dezembro até janeiro.',
    successCondition: 'Falar todos os 12 meses na ordem inversa correta sem pular nenhum.',
  },
  {
    id: 9,
    title: 'Arremesso na Ceia',
    materials: 'Folhas de papel amassadas e 1 copo.',
    objective: 'Faça 5 bolas de papel e acerte pelo menos 3 dentro de um copo a um palmo de distância.',
    successCondition: 'Pelo menos 3 bolas devem permanecer dentro do copo ao fim dos 60s.',
  },
  {
    id: 10,
    title: 'Cinco Vezes Feliz Natal',
    materials: 'Papel e caneta.',
    objective: 'Escreva a frase “Feliz Natal” 5 vezes seguidas no papel.',
    successCondition: 'Todas as 5 frases completas e com letras legíveis antes do apito final.',
  },
];
