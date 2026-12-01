# Prompts 2 a 12 — fatos, ajustes, capa, publicação, marca, render e conserto

Troque o que está entre colchetes. O **2** vem antes do mestre; do **3 ao 8** você ajusta; o **9**
escreve o texto do envio; o **10** adapta pra sua marca; o **11** renderiza; o **12** conserta erro.
Regra de ouro: **uma correção por mensagem**.

---

## 2. Antes do mestre: a história com os fatos conferidos

```text
Quero contar num YouTube Short de 60 a 90 segundos uma história real do tipo [TIPO, EX.: HERÓI COMUM, GOLPE GENIAL, ERRO
CARO, RESGATE, VIRADA DE DINHEIRO].

1. Me sugira 5 histórias que caibam nesse tempo, com 1 linha cada e o motivo de prender.
2. Na que eu escolher, pesquise na web e me traga a linha do tempo com data, lugar, nomes e números, cada fato com o link da fonte.
3. Marque o que é contestado, o que tem versões diferentes e o que é lenda.
4. Termine com um resumo de 150 palavras pronto pra colar no prompt mestre.

Não invente fala, número nem detalhe: se não achar fonte, diga que não achou.
```

## 3. Trocar o traço do desenho

```text
No short.html, troque só o traço, sem mexer em roteiro, tempos, legenda nem personagens.
Estilo novo: [ESCOLHA UM: recorte de papel com sombra suave / anime chapado com contorno fino / desenho de jornal antigo em
preto, branco e uma cor / aquarela com textura de papel feita com filtro SVG / massinha com brilho e contorno grosso].
1. Aplique a mesma regra em todos os personagens e cenários, usando as cores da ficha como base.
2. Me mostre primeiro a capa (tecla C) e a cena 1.
3. Só depois do meu OK aplique nas outras cenas.
```

## 4. Corrigir um personagem que mudou de cara

```text
O personagem [NOME] está diferente na cena [NÚMERO]: [O QUE MUDOU, EX.: CABELO DE OUTRA COR, ROSTO MAIS FINO].

1. Volte à ficha do elenco e deixe todas as cores e proporções dele em constantes no topo do arquivo.
2. Faça todas as cenas usarem a mesma função de desenho dele.
3. Não mude mais nada e me diga em quais cenas ele aparece.
```

## 5. Encurtar pra 59 segundos

```text
Encurte o short.html pra 59 segundos no total, sem perder o gancho da primeira frase nem o final que volta pra imagem do começo.

1. Me mostre antes quais frases da narração saem ou ficam mais curtas e quanto tempo cada cena passa a ter.
2. Depois do meu OK, ajuste narração, legenda, câmera e tempos de todas as cenas.
3. Confira que a soma das cenas dá 59 segundos e me diga o total.
```

## 6. Legenda maior e longe dos botões do YouTube

```text
Aumente a legenda do short.html pra [96] px, branca com contorno preto de 12 px e a palavra principal de cada bloco em [AMARELO #FFD400].

1. No máximo 3 palavras por vez.
2. Legenda sempre entre 55% e 72% da altura do palco e a pelo menos 90 px das bordas laterais.
3. Nunca por cima do rosto de um personagem: se cruzar, suba a câmera ou mude o enquadramento.
4. Se um bloco não couber em 1 linha, quebre em 2.
```

## 7. Mais movimento e ritmo

```text
O short.html está parado demais. Sem mudar roteiro nem tempos:

1. Em cada cena, uma câmera que se mexe o tempo todo: aproximação lenta, panorâmica ou tremida curta nos momentos de choque.
2. Na troca de cena, um corte seco ou um empurrão de câmera, nunca tela parada.
3. Personagens com movimento secundário: respiração, piscada, cabelo e roupa balançando.
4. Nos números e nas palavras fortes, um zoom rápido de 1.0 pra 1.08 em 0,3 segundo.

Me diga numa lista o que mudou em cada cena.
```

## 8. A capa do Short, em 3 versões

```text
Crie 3 versões de capa no short.html, nas teclas C, V e B:

1. O personagem principal em close, na expressão mais forte da história, com 2 a 4 palavras enormes no terço de cima: [FRASE
   CURTA, EX.: ELE VENDEU A TORRE].
2. O momento de maior tensão da história, com uma palavra só.
3. O antes e depois do personagem, com a tela dividida no meio.

Todas em 1080x1920, com rosto e texto no meio da imagem, longe das bordas, sem legenda e sem nada de interface por cima.
```

## 9. Título, descrição e comentário fixado

```text
Com base no roteiro do short.html, me entregue:

1. 5 títulos de até 60 caracteres, cada um com uma contradição ou uma pergunta que só o vídeo responde, sem o título inteiro em caixa alta.
2. Uma descrição de 3 linhas com o fato principal, o ano e o lugar, e uma linha final com as fontes que usamos.
3. Um comentário pra fixar que puxa conversa sobre a história, sem pedir like nem inscrição.
4. 3 ideias de próxima história do mesmo tipo.

Tudo em português do Brasil e sem fato que não esteja no roteiro.
```

## 10. A história da sua marca no mesmo formato

```text
Use o mesmo formato do prompt mestre, mas a história real é da minha marca: [ESCOLHA: a virada de um cliente / a origem do
fundador / o dia em que quase fechamos].

Fatos: [COLE DATAS, NÚMEROS, O ANTES E O DEPOIS, SÓ O QUE PODE SER DITO EM PÚBLICO].

Regras a mais:
1. O herói é a pessoa, não o produto, e a marca aparece uma vez só, no último quarto do vídeo.
2. Nenhum número que eu não tenha passado e nenhuma promessa de resultado.
3. Personagens em traço de desenho, inspirados nas características que eu descrever.
4. A última frase convida quem assiste a contar a própria história nos comentários.

Comece pela etapa 1 e espere o meu OK.
```

## 11. Render perfeito (quadro a quadro)

**Neste repositório**, o render quadro a quadro já existe e não precisa de plugin:

```text
Renderize shorts/[pasta]/short.html com tools/render.cjs, confira com ffprobe (1080x1920, H.264, 30 fps)
e me diga a duração e o tamanho do arquivo.
```

Alternativa do PDF, com o HyperFrames (HeyGen, Apache 2.0) no Claude Code:

```text
Usando /hyperframes:hyperframes, transforme o short.html desta pasta num projeto do HyperFrames em 1080x1920 e 30 quadros por segundo.

1. Mantenha desenhos, cores, legenda e o tempo de cada cena exatamente como estão.
2. Ligue a função render(t) do arquivo à linha do tempo do HyperFrames, pra cada quadro ser desenhado no tempo certo.
3. Rode o lint, abra a prévia e espere o meu OK.
4. Depois do OK, renderize com npx hyperframes render --output short.mp4 e me diga a duração e o tamanho do arquivo.
```

## 12. Consertar tela preta ou animação travada

```text
O short.html [ABRE COM TELA PRETA / TRAVA NA CENA X / A LEGENDA SOME].

1. Leia o arquivo inteiro e me diga a causa provável antes de mudar qualquer coisa.
2. Corrija só o que causa o problema, sem reescrever cenas que funcionam.
3. Garanta que render(t) desenha qualquer segundo do zero, sem depender do quadro anterior.
4. Me entregue o arquivo novo inteiro, com a lista do que mudou.

Erro do console, se houver: [COLE O ERRO]
```
