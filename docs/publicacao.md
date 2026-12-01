# Do MP4 ao Short publicado

## 1. Som

O vídeo sai **mudo**, com a história inteira na legenda. Três caminhos:

- **Voz da Microsoft, sincronizada com a legenda** (recomendado aqui): veja o passo 6 do `CLAUDE.md`
  (`tools/narrar.py` + `render.cjs --audio`). Sai o `final.mp4` já com a voz.
- **Narração no app do YouTube** (com a sua voz): Criar → Enviar um vídeo → `short.mp4` → Avançar →
  **Narração**, lendo a legenda. **Volume** equilibra voz e música.
- **Música sem risco**: baixe uma faixa da **Biblioteca de áudio do YouTube Studio** (sem Content ID) e:

  ```bash
  tools/musica.sh shorts/minha-historia/short.mp4 musica.mp3 0.25
  ```

  Com narração gravada por você (`narracao.wav`) junto:

  ```bash
  tools/musica.sh shorts/minha-historia/short.mp4 musica.mp3 0.20 narracao.wav
  ```

- **Música da biblioteca dos Shorts (no app)**: a maioria vai até 90 s; algumas param em 60 ou 30 s.

> ⚠️ Short com **mais de 1 minuto** e **qualquer** reivindicação do Content ID fica bloqueado no
> mundo todo. Use a Biblioteca de áudio ou encurte pra 59 s (prompt 5).

## 2. Envio

- Computador: YouTube Studio → Criar → Enviar vídeos (até 15 de uma vez).
- Celular: Criar → Enviar um vídeo (título até 100 caracteres).
- Vertical ou quadrado de **até 3 minutos** já vira Short, sem hashtag.
- **Título**: prompt 9 (5 opções, até 60 caracteres, com contradição ou pergunta).
- **Descrição**: fato principal, ano e lugar + linha final com as fontes do prompt 2.
- **Uso de IA** (Atributos): desenho que não parece real → **Não**. Cena realista ou música gerada
  por IA como foco → **Sim**. Roteiro, título e miniatura feitos com IA não precisam de declaração.

## 3. Thumbnail

- Arquivo: `capa.png` (gerada pelo `render.cjs` a partir da tecla C) ou um quadro do vídeo:

  ```bash
  tools/capa.sh shorts/minha-historia/short.mp4 3
  ```

- Formato: JPG ou PNG, 9:16, ideal 2160x3840, mínimo 640 px de altura, até 50 MB. Rosto e texto no meio.
- Computador: YouTube Studio → Conteúdo → aba **Shorts** → abra o Short → Miniatura → Fazer upload de arquivo → Salvar.
- Celular: app YouTube Studio → Conteúdo → o Short → Editar → Editar miniatura → Fazer upload → Atualizar.
- Sem botão de upload? A conta precisa ser **verificada por telefone** (cada número serve pra até 2 canais por ano).

## 4. Checklist antes de publicar

- [ ] A história tem pelo menos 3 fatos conferidos em fonte, e nada inventado
- [ ] O gancho está na primeira frase e cabe em 2 segundos
- [ ] Duração entre 60 e 90 s, ou 59 s se a música não for da Biblioteca de áudio
- [ ] Cada personagem mantém as mesmas cores em todas as cenas
- [ ] A legenda inteira fica dentro do palco e longe da faixa de baixo
- [ ] O MP4 tem 1080x1920 e começa já no primeiro quadro do desenho
- [ ] Thumbnail 9:16 com 2 a 4 palavras, e a conta verificada por telefone
- [ ] Uso de IA marcado certo e música sem risco de reivindicação

## 5. Erros comuns

| Problema | Solução |
|---|---|
| Tela preta / nada se mexe | `node tools/render.cjs ... --preview` mostra os erros da página; use o prompt 12 |
| Personagem mudou de cara | Prompt 4: cores em constantes, uma função por personagem |
| Desenho parado demais | Prompt 7 |
| Legenda embaixo dos botões | Prompt 6 (entre 55% e 72% da altura) |
| Entrou como vídeo longo | Passou de 3 min ou saiu deitado; o `render.cjs` sempre entrega 1080x1920 |
| Short bloqueado | > 1 min + reivindicação de música → troque a faixa ou encurte pra 59 s |
| Gravação engasgando | Não se aplica aqui: o `render.cjs` desenha quadro a quadro |
| Sem upload de miniatura | Verifique a conta por telefone |

## Fontes do guia original

- Planos do Claude: https://claude.com/pricing
- Shorts de até 3 minutos: https://support.google.com/youtube/answer/15424877?hl=pt-BR
- Miniatura personalizada: https://support.google.com/youtube/answer/72431?hl=pt-BR
- Declaração de uso de IA: https://support.google.com/youtube/answer/14328491?hl=pt-BR
- Conteúdo não original / monetização: https://support.google.com/youtube/answer/1311392?hl=pt-BR
- HyperFrames: https://github.com/heygen-com/hyperframes
