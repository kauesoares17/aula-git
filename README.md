# Estúdio de Shorts animados com o Claude

Desenho animado vertical (1080x1920, 60–90 s) contando uma história real, pronto pra subir como
YouTube Short — sem gerador de imagem ou vídeo: o Claude **escreve o desenho como código** (SVG +
JavaScript) e este repositório transforma em MP4.

> Baseado no guia *"Desenho animado com o Claude: o prompt mestre, o MP4 vertical de graça e o Short com thumbnail"*.
> Diferença principal: em vez de gravar a tela e aparar com ffmpeg (passos 6–8 do guia), aqui o
> `tools/render.cjs` desenha **quadro a quadro**, sem engasgos e já no formato certo.

## Como pedir um Short novo (no Claude Code)

```text
Novo Short: golpe-torre-eiffel, 75 s, tipo golpe genial. Siga o CLAUDE.md.
```

O Claude vai: levantar os fatos com fonte → escrever o `roteiro.md` e **esperar seu OK** →
desenhar o `short.html` → conferir prévias → renderizar `short.mp4` + `capa.png`.

## Estrutura

```text
CLAUDE.md                 regras do estúdio (o Claude lê sozinho)
template/short.html       motor: palco, relógio render(t), elenco, câmera, legenda, controles
template/roteiro.md       modelo da etapa 1 (plano)
tools/novo-short.sh       cria shorts/<slug>/ a partir do template
tools/render.cjs          short.html → short.mp4 (1080x1920, H.264, 30 fps) + capa.png
tools/narrar.py           narração com voz neural da Microsoft (pt-BR) + legenda sincronizada
tools/musica.sh           junta música da Biblioteca de áudio (e narração) → final.mp4
tools/capa.sh             tira um quadro do vídeo como capa
prompts/01-prompt-mestre.md
prompts/02-a-12-ajustes.md  fatos, traço, personagem, 59 s, legenda, ritmo, capa, título, marca, render, conserto
docs/tipos-de-historia.md   6 tipos de história com gancho pronto + o que deu view
docs/publicacao.md          som, envio, thumbnail, checklist e erros comuns
shorts/exemplo-nasa-marte/  Short de exemplo (33 s) — "Erro caro"
```

## Comandos

```bash
tools/novo-short.sh minha-historia
```

```bash
node tools/render.cjs shorts/minha-historia/short.html --preview
```

```bash
node tools/render.cjs shorts/minha-historia/short.html
```

```bash
tools/musica.sh shorts/minha-historia/short.mp4 musica.mp3 0.25
```

Requisitos: Node 18+, `playwright` com Chromium e `ffmpeg` (já instalados no ambiente do Claude Code na nuvem).
Um Short de 90 s renderiza em cerca de 3 minutos.

Pra assistir no navegador: abra o `short.html` — espaço toca/pausa, R volta ao zero, setas andam
1 s, 1–9 pulam de cena, C mostra a capa.

## Sem Claude Code?

Dá pra seguir o caminho original do guia: cole o `prompts/01-prompt-mestre.md` no claude.ai, baixe
o `short.html`, grave a tela (Mac: Shift+Cmd+5 · Windows: Win+Shift+R) e apare com:

```bash
ffmpeg -ss 1 -i gravacao.mov -t 90 -vf "crop='min(iw,ih*9/16)':'min(ih,iw*16/9)',scale=1080:1920:flags=lanczos,fps=30,format=yuv420p" -c:v libx264 -crf 18 -preset slow -an -movflags +faststart short.mp4
```
