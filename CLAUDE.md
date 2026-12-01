# Estúdio de Shorts animados

Este repositório produz YouTube Shorts de desenho animado (60–90 s, 1080x1920) contando histórias
reais. O Claude escreve o desenho como código (SVG + JS num `short.html`) e o `tools/render.cjs`
renderiza quadro a quadro com Chromium + ffmpeg. Tudo em português do Brasil.

## Fluxo obrigatório (2 etapas — nunca pule a 1)

1. **Fatos** (prompt 2 em `prompts/02-a-12-ajustes.md`): pesquise, liste cada fato com fonte,
   marque o contestado/lenda. Nada de data, número ou fala inventada.
2. **Etapa 1 — plano**: `tools/novo-short.sh <slug>` e preencha `shorts/<slug>/roteiro.md`
   (gancho, 8–12 cenas com tempos e narração exata a ~2,5 palavras/s, elenco com hex, cenários,
   final que emenda no loop, capa). **Pare e espere o OK do usuário.**
3. **Etapa 2 — desenho**: edite `shorts/<slug>/short.html` (cópia do template). Troque só as
   seções 1 (paleta/`CAST`), 3 (funções de elenco/cenário), 4 (`SCENES`) e a capa (`drawCover`).
   Motor, legenda e controles (seções 5–7) não precisam mudar.
4. **Conferir**: `node tools/render.cjs shorts/<slug>/short.html --preview` e **olhe** as imagens em
   `preview/` (2 quadros por cena + `capa.png`). Verifique: legenda dentro do palco e fora dos rostos,
   sem borda preta quando a câmera afasta, personagens com as mesmas cores, nada parado > 2 s.
5. **Render**: `node tools/render.cjs shorts/<slug>/short.html` → `short.mp4` + `capa.png`.
   Confirme com `ffprobe` (1080x1920, h264, 30 fps, yuv420p).
6. **Narração (opcional)** — voz neural da Microsoft (pt-BR Antonio, Francisca ou Thalita) via `edge-tts`:
   `node tools/render.cjs shorts/<slug>/short.html --scenes`, depois
   `python3 tools/narrar.py shorts/<slug> --voz pt-BR-AntonioNeural` (gera `narracao.wav` + `timing.js`;
   a legenda passa a seguir a voz e cenas curtas são esticadas), depois
   `node tools/render.cjs shorts/<slug>/short.html --audio shorts/<slug>/narracao.wav` → `final.mp4`.
   Use `cue("palavra", reserva)` nas cenas pra efeitos caírem na hora em que a palavra é falada.
   Campo `fala` na cena = texto falado diferente da legenda (ex.: "EUA" → "Estados Unidos").
   Precisa do host `speech.platform.bing.com` liberado. É uso não oficial do serviço do Edge:
   pra canal monetizado, recomende o Azure AI Speech.
7. **Publicação**: prompt 9 no fim do `roteiro.md`; som e envio em `docs/publicacao.md`.

## Regras do motor (`template/short.html`)

- `render(t)` desenha o quadro inteiro do zero; nada de estado entre quadros nem `Math.random`
  solto (use `rng(semente)`).
- Narração na cena com `*destaque*` → amarelo na legenda. Legenda gerada automaticamente em
  blocos de até 3 palavras, entre 55% e 72% da altura.
- Cada personagem é uma função única (`person(id, {...})`), cores só em `CAST`/`PAL`.
- Fundos com sangria (`x=-W y=-H width=3W height=3H`) pra câmera nunca mostrar borda.
- `window.SHORT` precisa continuar exposto — é o contrato com o `render.cjs`.
- Personagens e cenários **originais**; nunca copiar personagem, estilo ou cenário de desenho,
  canal ou estúdio existente.
- Uma correção por pedido; ajustes seguem os prompts 3–8 e 12.
