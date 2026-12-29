# Ooutro Pedro: site (link da bio)

## O que é
O repositório do Pedro: os projetos que ele fez e os conteúdos que ele grava, num lugar só. React + Vite. Desde 2026-12-27 não é mais mídia kit nem página de parceria.

## Visual e tom (escolha do Pedro em 2026-12-27)
- Moderno e neutro. Sem foto dele e sem a pessoa como foco. A cor vem das imagens dos projetos e das capas.
- Abertura: "Por aqui me chamam de Mestre 🖖🏾". Único emoji do site.
- Texto curto e literal, sem frase de efeito. Claro ou escuro conforme o aparelho.
- Reprovado: nome gigante com foto recortada, fundo creme e amarelo manteiga.

## Páginas
| Endereço | O que é | Onde mexer |
|---|---|---|
| `/` | YouTube, Projetos, Curtos e Contato | `src/App.jsx` |
| `/oasis/` | Apresentação do The Oasis, com botão para o jogo e aviso sobre a conta | `public/oasis/index.html` |
| `/agente/` | Ooutro Agente | gerada por `produto-ia/site/publicar.py`, não editar aqui |
| `/jogos/` | Jogos do Mestre | gerada por `jogos-familia/montar.py publicar`, não editar aqui |

## Como editar
- **YouTube:** abre o site desde 2026-12-29, por ser o conteúdo principal. O site lê a lista pública do canal (`api/videos.js`), ignora os Shorts e mostra os 4 vídeos mais novos; a Vercel guarda por 30 min. Vídeo não listado não aparece. `src/videos.json` é a reserva se a leitura falhar.
- **Projeto novo:** uma entrada no array `PROJETOS` (imagem 4:3 em `public/projetos`).
- **Post novo:** uma linha no array `CONTEUDO` (capa 3:4 em `public/capas`). Os filtros saem do `tema`.
- **The Oasis:** aberto ao público em 2026-12-28, a pedido do Pedro. O jogo roda em `https://the-oasis-jogo.fly.dev`; se o endereço mudar, trocar em `public/oasis/index.html`.
- **Imagem que aparece ao mandar o link:** `public/projetos/compartilhar.jpg` e `public/oasis/compartilhar.jpg` (1200x630).

## Contador
Web Analytics da Vercel, projeto `ooutro-pedro`. Visitas por página, e os cliques que saem do site aparecem como `/clique/conteudo`, `/clique/direct`, `/clique/instagram`, `/clique/tiktok`, `/clique/youtube` (rodapé), `/clique/youtube-ultimo`, `/clique/youtube-video`, `/clique/youtube-inscrever`, `/clique/youtube-playlist`, `/clique/youtube-canal` e `/clique/jogar-oasis`. `/jogos/` não tem contador.

## Comandos
```bash
npm run dev
npm run build
npm run preview
```
`/agente/`, `/oasis/` e `/jogos/` só abrem direito no `preview`, depois do `build`. Push na `main` publica: só com o OK do Pedro.
