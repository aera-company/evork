# EVORK · filme da hero

Projeto Remotion separado da landing. O filme é montado aqui e exportado como mp4 para o slot da hero.

- **Recortar**: editar `src/timeline.ts` (ordem, duração, trecho do clipe, zoom, ponto de foco). Não custa crédito.
- **Ver ao vivo**: `npm run studio`
- **Renderizar**: `npm run render` → `out/hero-film.mp4`
- **Levar para o site**: `ffmpeg -i out/hero-film.mp4 -an -c:v libx264 -crf 25 -preset slow -pix_fmt yuv420p -movflags +faststart ../../LANDING/public/media/v2/hero.mp4`

## Direção (corte 04, 02/12/2026)

Referência de dinâmica: `~/Desktop/filme_ref_melissa.mp4` (HUMAN, 41 s, cerca de 48 cortes). O que se leva dela, sem copiar:

- É um filme de **planos vivos**. Quadros gráficos (raio-x, wireframe com rótulos) são pontuação, menos de 10% do tempo.
- O ritmo **alterna rajadas e respiros**: sequências de cortes de 0,2 a 0,35 s e planos sustentados de 1 a 2 s.
- A **escala muda o tempo todo**: paisagem, figura, detalhe, macro.
- Todo plano tem movimento próprio.

Regras desta montagem: sem trilha; nenhum plano com menos de 6 quadros (0,2 s); versões Remotion fixadas em 4.0.488.

## Material

`public/c_*.mp4` são os clipes gerados (MAGI-2), `public/F_*.png` os quadros gráficos. Origem e prompts em `ASSETS/v2/README.md`.

## Regra de marca

Toda transformação lê como tecelagem: fio, trama, costura. Sem líquido, sem cromado, sem scanner genérico (decisão de 02/12/2026). Sem close de rosto e sem grupo andando.

## Estado (02/12/2026)

Duas composições, decisão do Tiago: a hero do site pede calma, o corte rápido vira base do teaser.

- **`HeroLoop`** (`src/hero.ts`): loop calmo para a hero. Quatro planos longos com fusão: fios viram trama, a malha é tecida, o trabalhador entra na luz, segue para a planta. 12 s. Render: `npx remotion render src/index.ts HeroLoop out/hero-loop-calm.mp4 --codec h264 --crf 20 --muted`
- **`HeroFilm`** (`src/timeline.ts`): corte rápido, cerca de 36 cortes em 11,4 s, abre com o take da trama inteiro em 5x. Base do teaser com trilha. Último render: `out/hero-film-cut06.mp4`.

- **`Teaser`** (`src/teaserCut.ts`, `src/Teaser.tsx`): filme de campanha com trilha, 32 s. Usa os últimos 32 s de "Mechanical Revelation" (3:19,85 a 3:51,9), que já têm arco de trailer: três batidas fortes, groove, pico e batida final. Andamento 132,45 BPM; `B(k)` converte batida em quadro e todo corte cai em batida ou meia batida. História: fiber, weave, garment, work. Regra desde o corte 02: nenhuma imagem volta. Corte 03 usa as dez fotos editoriais de `ASSETS/v2/editorial`. Render: `npx remotion render src/index.ts Teaser out/evork-teaser-cut01.mp4 --codec h264 --crf 18`

Regra: mostrar o vídeo ao Tiago antes de subir para o site.

## CUT 05, director's cut (02/12/2026)

Composição `Cut05` em `src/cut05/` (independente da CUT 04, que tem cópia do código em `MOTION/hero-film-src-cut04`). 40,6 s, trilha a partir de 3:13,4.
Áudio: `python3 build_cut05_audio.py` (trilha + sound design sintetizado, stem em `out/cut05_fx_stem.wav`).
Interna (3x): `npx remotion render src/index.ts Cut05 out/EVORK_TEASER_CUT05_DIRECTORS_CUT_MASTER.mp4 --crf 16`
Pública (sem o número): idem com `--props='{"pub":true}'`. Headlines em maiúsculas: `CAPS = true` em `src/cut05/grid.ts`.

## CUT 06, final (02/12/2026)

Composição `Cut06` (`src/cut06/`). `./render_final.sh` refaz os masters e o pacote `MOTION/CAMPAIGN_ASSETS`; o WEB final foi reencodado em duas passagens a 2,5 Mbps. Interno com 3x: FINAL_MASTER e FINAL_PREVIEW. Sem 3x: FINAL_PUBLIC_MASTER e FINAL_WEB (landing).
