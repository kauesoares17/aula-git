# Prompt 1 — O prompt mestre do desenho animado

Troque o que está entre colchetes. Funciona no claude.ai (gera `short.html` pra baixar) e aqui no
Claude Code (gera em `shorts/<pasta>/short.html` a partir do `template/short.html` e renderiza o MP4
com `tools/render.cjs`, sem gravar a tela).

```text
Você é o meu estúdio de desenho animado. Vamos fazer um YouTube Short vertical, 1080x1920, de [75] segundos (entre 60 e 90),
contando esta história real:

[COLE AQUI O RESUMO DA HISTÓRIA, COM DATAS, NOMES, LUGARES E NÚMEROS]

Narração e legenda em português do Brasil. Traço: desenho vetorial chapado, contorno escuro grosso, cores fortes e sombra em bloco,
no estilo de animação de TV pra adulto.

Trabalhe em 2 etapas e não pule a etapa 1.

ETAPA 1, O PLANO (só texto, sem código)
1. Fatos: liste os fatos que vai usar. Não invente data, número nem fala de pessoa real; o que não estiver no resumo, marque como sugestão.
2. Gancho: 3 opções de primeira frase que prendem nos 2 primeiros segundos, com conflito, contradição ou número, e diga qual é a melhor.
3. Roteiro em 8 a 12 cenas. Em cada uma: início e fim em segundos, a narração exata (cerca de 2,5 palavras por segundo, de 150 a
   225 palavras no total), o que aparece na tela e o movimento de câmera.
4. Ficha do elenco: pra cada personagem, nome, idade, silhueta (formato da cabeça e do corpo), 3 a 5 cores em hexadecimal, um traço
   marcante que aparece em toda cena e as expressões que a história pede.
5. Cenários: de 3 a 5, cada um com 3 camadas (fundo, meio e frente) e a paleta.
6. Final: a última cena fecha a história numa frase e termina numa imagem que combina com a primeira, pro Short emendar no loop.
Pare aqui e espere o meu OK.

ETAPA 2, O DESENHO ANIMADO (só depois do meu OK)
Monte tudo num arquivo só, short.html, em HTML, CSS e JavaScript puro, com SVG desenhado no código. Nada de biblioteca,
imagem, fonte ou link externo. Se tiver ambiente de código, escreva o arquivo por partes (motor, elenco, cenários, uma cena por vez) e
me entregue o short.html pra baixar.
1. Palco: uma div de 1080x1920 que escala pra caber inteira na janela, centralizada, com o resto da página preto. Nada do vídeo fica fora do palco.
2. Relógio: uma função render(t) desenha o quadro inteiro a partir do tempo t em segundos, sem depender do quadro anterior, pra que
   pausar e pular pra qualquer segundo mostre o quadro certo. O play usa requestAnimationFrame e performance.now(). Nada de
   Math.random solto: se precisar de variação, use um gerador com semente fixa.
3. Controles: espaço dá play e pausa, R volta ao zero, as setas andam 1 segundo, as teclas 1 a 9 pulam pro começo de cada cena e C
   mostra a capa. O arquivo abre parado no quadro 0. A dica dos atalhos fica fora do palco e some quando o vídeo toca, e o cursor some
   sobre o palco durante o play.
4. Elenco: cada personagem é uma função que desenha um grupo SVG a partir da ficha, com as cores em constantes no topo do
   arquivo, cabeça, tronco, braços e pernas em grupos separados que giram nas articulações, piscada a cada 3 ou 4 segundos, boca que
   mexe quando a narração fala dele e as expressões da ficha. Nenhum personagem muda de cor, proporção ou roupa entre as cenas.
5. Cenários e câmera: as 3 camadas de cada cenário andam em velocidades diferentes (paralaxe). A câmera é um transform no grupo
   do mundo, com aproximação, afastamento e panorâmica suavizados. Nenhum trecho fica parado por mais de 2 segundos.
6. Legenda: a narração aparece em blocos de 1 a 4 palavras, no tempo certo, em fonte sem serifa bem pesada (Arial Black, Impact ou
   sans-serif), de 80 a 96 px, branca com contorno preto de 10 px e a palavra principal em amarelo. A legenda fica entre 55% e 72% da
   altura do palco e a pelo menos 90 px das laterais.
7. Ano, valor e idade entram como etiqueta grande na cena em que aparecem.
8. Capa (tecla C): o personagem principal em close, na expressão mais forte, com 2 a 4 palavras enormes no terço de cima.
9. A duração total é a soma das cenas, e o último quadro fica parado 1 segundo no fim.
10. Antes de entregar, confira e me diga: se o arquivo abre sem erro, se a soma das cenas bate com a duração, se toda legenda cabe
    no palco, se cada personagem mantém as cores da ficha em todas as cenas e quantas linhas o arquivo tem.

Crie personagens e cenários originais, sem copiar personagem, cenário ou estilo de nenhum desenho, canal ou estúdio que existe.
```

## Versão curta para usar aqui no Claude Code

```text
Novo Short: [nome-da-pasta], [75] s, história: [RESUMO COM DATAS, NOMES, LUGARES, NÚMEROS].
Siga o CLAUDE.md: etapa 1 em shorts/[nome-da-pasta]/roteiro.md e espere meu OK.
```
