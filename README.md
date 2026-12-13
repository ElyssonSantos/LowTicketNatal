# Natal da Família — Kit Digital de 5 Minigames Natalinos

Aplicativo web **mobile-first** e **PWA offline** em português do Brasil (`pt-BR`) com cinco minigames natalinos para jogar na mesma tela durante a ceia em família.

## Os 5 Minigames

1. **Quiz da Ceia** (`src/data/quizData.ts`): 30 perguntas natalinas com 4 alternativas, explicação curta, confirmação antes da revelação e cronômetro configurável (30s por padrão).
2. **Adivinhe o Filme** (`src/data/moviesData.ts`): 12 pistas em emojis sem repetição na partida, escolha de aposta (1 ou 2 pontos), revelação e ajuste automático no placar (mínimo zero).
3. **Duelo de Memória** (`src/data/memoryData.ts`): 12 símbolos natalinos ilustrados (`public/art/symbols/*.webp`), com modo padrão de **6 pares** no celular e opção de **12 pares**.
4. **Desafio de Um Minuto** (`src/data/challengesData.ts`): 10 missões cronometradas (60s), nas quais todas as equipes tentam a mesma missão, uma por vez.
5. **Bingo Natalino Digital** (`src/data/bingoData.ts`): painel de sorteio dos 24 símbolos sem repetição, histórico expansível e conferência automática das **12 cartelas oficiais (01 a 12)** com centro `LIVRE`.

> **Observação sobre o conteúdo dos PDFs:** Todos os 5 PDFs do kit (`Natal-da-Familia-Quiz-30-Perguntas.pdf`, `Adivinhe-o-Filme.pdf`, `Memoria-de-Natal.pdf`, `Desafio-de-Um-Minuto.pdf` e `Bingo-Natalino.pdf`) foram utilizados como fonte direta. No Quiz, cada pergunta originalmente possuía 3 alternativas e recebeu uma 4ª alternativa plausível e explicação curta para atender ao formato de 4 opções.

---

## Como rodar localmente

Pré-requisito: Node.js 20+ e npm.

```bash
npm install
npm run dev
```

Abra o endereço exibido no terminal (por padrão `http://localhost:5173`).

---

## Como gerar o build de produção

```bash
npm run build
npm run preview
```

O comando `npm run build` executa a verificação de tipos TypeScript (`tsc -b`), gera os arquivos otimizados em `dist/` e cria automaticamente `dist/precache-manifest.json` com todos os recursos necessários aos 5 jogos (JS, CSS, fontes `@fontsource`, ilustrações WebP em `public/art/` e ícones) para o Service Worker (`public/sw.js`).

---

## Publicação na Vercel e Entrega Comercial (Cakto)

1. Suba o repositório para o GitHub.
2. Conecte o repositório na **Vercel** (preset automático: `Vite`, Build Command: `npm run build`, Output Directory: `dist`).
3. O arquivo `vercel.json` já configura rewrites de SPA e `Cache-Control: no-cache` para `/sw.js`.
4. **Atenção comercial:** Mantenha o deploy inicialmente como **prévia** antes de divulgar o endereço aberto. Este MVP armazena a sessão, equipes e placar apenas localmente no aparelho (`localStorage`). A entrega comercial e validação de compra via **Cakto** exigem integração própria (backend/webhook ou portal autenticado) antes da abertura ao público — **não** utilize link secreto ou senha fixa no frontend como proteção de acesso.

---

## Como testar o modo offline (modo avião)

O Service Worker (`public/sw.js`) realiza o pré-cache apenas no build de produção (`npm run build` + `npm run preview` ou deploy HTTPS na Vercel):

1. Execute `npm run build` e depois `npm run preview`.
2. Abra a URL em uma aba normal do navegador (com internet/servidor ativo) para que o Service Worker registre e baixe todos os ativos do `precache-manifest.json`.
3. Aguarde aparecer o selo **"Pronto para jogar offline"** no cabeçalho.
4. Ative o modo Offline no DevTools (ou modo avião no celular) e recarregue a página: os 5 jogos, fontes, ilustrações e placar continuarão funcionando normalmente.

---

## Como atualizar o conteúdo dos jogos

Todos os textos, perguntas, pistas e cartelas ficam isolados em arquivos editáveis dentro de `src/data/`:

- `src/data/quizData.ts` — perguntas, 4 alternativas, índice correto (`0..3`) e explicação.
- `src/data/moviesData.ts` — sequência de emojis, título oficial e dica.
- `src/data/memoryData.ts` — lista dos 12 pares de símbolos ilustrados.
- `src/data/challengesData.ts` — título, materiais, objetivo e condição de sucesso.
- `src/data/bingoData.ts` — os 24 símbolos e as 12 matrizes `5x5` das cartelas impressas (`01` a `12`).
- `public/art/` — cena de abertura (`hero-scene.webp`), capas dos 5 jogos (`covers/*.webp`) e os 24 símbolos natalinos (`symbols/*.webp`) otimizados a partir dos PDFs da coleção.
