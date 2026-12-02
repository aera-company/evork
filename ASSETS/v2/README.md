# EVORK / assets V02

Gerados em 02/12/2026 no Magnific (modo automático gratuito, 0 créditos), com os renders
EVK_01, EVK_02 e EVK_03 como referência de imagem. São conceitos de IA, não fotografias
do produto nem de operações reais. Prompts em `LANDING/docs/V02_GENERATION_PLAN.md`.

- `EVK_V2_WORLD_OFFSHORE.jpg`
- `EVK_V2_WORLD_PLANT.jpg`
- `EVK_V2_WORLD_EXTREME.jpg`

Resolução: a do modo gratuito (ver dimensões dos arquivos). Refazer em 4K quando houver plano pago.

## Segundo lote (02/12/2026, mesmo modo gratuito)

- `EVK_V2_09_HUMAN.jpg`, `EVK_V2_11_MOVEMENT.jpg`, `EVK_V2_12_TEAM.jpg`, `EVK_V2_08_DETAIL.jpg`: substituem os previews 09, 11, 12 e 08 no site.
- `EVK_V2_17_SHIRT.png`, `EVK_V2_18_TROUSERS.png`, `EVK_V2_19_OUTERWEAR.jpg`: linhas conceito do catálogo.
- `_descartadas/`: primeira tentativa de camisa e calça, que saiu como macacão.

Os previews originais em `ASSETS/` não foram alterados. O site troca por estes via `LANDING/src/content/assets.v2.json`.

## Pôster da hero (02/12/2026)

- `EVK_V2_HERO_POSTER_B.jpg`: em uso no site como imagem de espera do filme.
- `EVK_V2_HERO_POSTER_A.jpg`: alternativa, não usada.

## Clipes (Higgsfield, MAGI-2)

- `EVK_V2_WORLD_OFFSHORE_clip.mp4`: 6 s, 1080p, gerado em 02/12/2026 a partir do still offshore (15 créditos). No site roda em vai e volta para o loop não ter salto.

## Clipes completos (Higgsfield, MAGI-2, 02/12/2026, 120 créditos no total)

Todos em 1080p, sem áudio, gerados a partir de um still aprovado como quadro inicial.

- `EVK_V2_HERO_clip.mp4`: 12 s, a partir do pôster B.
- `EVK_V2_WORLD_OFFSHORE_clip.mp4`, `EVK_V2_WORLD_PLANT_clip.mp4`, `EVK_V2_WORLD_EXTREME_clip.mp4`: 6 s cada.
- `EVK_V2_FINALE_clip.mp4`: 6 s, a partir do EVK_06.
- `EVK_V2_MANIFESTO_zip_clip.mp4`, `_stair_clip.mp4`, `_fabric_clip.mp4`: 4 s cada.

As versões do site ficam em `LANDING/public/media/v2/`, comprimidas. Clipes sem pessoa andando
rodam em vai e volta (`LANDING/scripts/make_loop.sh`); os de caminhada rodam só para frente, com fade nas pontas.

## Hero dinâmica (02/12/2026), pasta `hero/`

Referências de linguagem: `~/Downloads/REFS DESIGN` (pôsteres experimentais: raio-x, wireframe, cromado, retícula, distorção de scanner).

- Geradas no Magnific gratuito: `H_XRAY`, `H_WIRE`, `H_CHROME`, `H_SCAN`, `H_FIGURE_A` (em uso, mãos visíveis), `H_FIGURE_B` (alternativa).
- Derivadas localmente dos renders nativos: `F_HALFTONE`, `F_NEGATIVE`, `F_WEAVE_BLUE`, `F_FIBER_MONO`.
- Vídeos de interseção (Higgsfield, MAGI-2, 4 s, 10 créditos cada): `V_XRAY_FIGURE.mp4`, `V_WIRE_CHROME.mp4`.
- A sequência é montada por `LANDING/scripts/build_hero_montage.py` (ordem e duração de cada corte ficam lá).

## Planos de tecelagem (02/12/2026, Higgsfield MAGI-2, 4 s, 10 créditos cada)

Direção: toda transformação da EVORK lê como tecelagem (fio, trama, costura). Nada de líquido, cromado ou scanner.

- `hero/V_WIRE_WEAVE.mp4`: o wireframe é tecido por faixas de fio de cima para baixo até virar o macacão.
- `hero/V_YARN_WEAVE.mp4`: fios soltos se cruzam e fecham numa trama.
- `hero/V_STITCH.mp4`: agulha costurando a faixa refletiva.
- `hero/V_BOOTS.mp4`: botas pisando em grade metálica.

Fora do filme desde o corte 03: `V_WIRE_CHROME.mp4` (só o primeiro segundo foi usado, depois removido) e o trecho de raio-x de `V_XRAY_FIGURE.mp4`.
