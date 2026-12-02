# EVORK V02 · roteiro de geração

Data: 02/12/2026. Fila de geração planejada, com preços cotados no mesmo dia. O que foi de fato gerado está em `ASSETS/v2/README.md`.

Regras para todas as gerações:

- **Referência obrigatória**: enviar `EVK_01`, `EVK_02` e `EVK_03` (frente, perspectiva, costas) como referência de imagem em toda geração que mostre o macacão. Sem isso, cada asset inventa uma peça diferente.
- **Sem texto na imagem**: nada de logotipos, selos, etiquetas de certificação, números ou símbolo de marca registrada. A etiqueta EVORK no peito pode aparecer como está nos renders.
- **Sem cena de prova**: nada de fogo, faísca, ensaio de laboratório ou teste de resistência.
- **Sem pessoa real**: rostos genéricos, nenhuma semelhança com pessoa conhecida.
- **Continuam conceituais**: salvar em `ASSETS/v2/` e declarar no site como conceito de IA.
- **Parar para aprovação** depois do teste e depois da primeira tomada de cada vídeo.

Descrição fixa da peça, para colar nos prompts:

> signal-orange industrial coverall with a visible ripstop grid weave, silver reflective bands on both sleeves and both legs, two zipped chest pockets, a black contrast mesh panel on the left chest, a pocket on the sleeve, stand collar, small black woven label on the chest

## Ordem de execução

| # | Asset | Slot | Modelo | Formato | Créditos |
|---|---|---|---|---|---|
| 0 | Teste de consistência | (nenhum) | `gpt_image_2_6` | 16:9, 4K, alta | 3,25 |
| 1 | Ambiente offshore | `worldOffshore.src` | `gpt_image_2_6` | 16:9, 4K, alta | 3,25 |
| 2 | Ambiente planta industrial | `worldPlant.src` | `gpt_image_2_6` | 16:9, 4K, alta | 3,25 |
| 3 | Ambiente condição extrema | `worldExtreme.src` | `gpt_image_2_6` | 16:9, 4K, alta | 3,25 |
| 4 | Teaser da hero, 12 s | `heroFilm.src` | `seedance_2_5` | 16:9, 1080p, sem áudio | 192 |
| 5 | Loop do fechamento, 6 s | `finaleLoop.src` | `magi_2` | 16:9, 1080p, sem áudio | 15 |
| 6 | Clipes dos ambientes, 6 s cada | `world*.video` | `magi_2` | 16:9, 1080p, sem áudio | 45 |
| 7 | Clipes do manifesto, 4 s cada | `manifestoClip.clips` | `magi_2` | 4:5 (ou 3:4), 1080p | 30 |
| 8 | Miniaturas do manifesto | `ASSETS/` EVK_07 a 13 | `gpt_image_2_6` | 2K, média | 14 |

Total em uma tomada: cerca de 310 créditos. Com uma repetição por vídeo: cerca de 590.
Se o orçamento for curto, parar depois do item 3 (13 créditos).

## Prompts

### 0. Teste de consistência

Mesmo prompt do item 1. Critério de aprovação: a peça gerada tem a mesma trama, as faixas nos mesmos lugares e o mesmo painel preto dos renders. Se não tiver, ajustar a descrição antes de gastar o resto.

### 1. Offshore

> Cinematic wide shot at blue hour on the deck of an offshore platform. One worker seen from behind at three-quarter angle, standing at the railing, wearing a [descrição fixa]. Steel structure, wet deck reflecting sodium work lights, heavy sea and low cloud behind. The worker occupies the left third; the right two thirds are sea, sky and structure with room for interface elements. Deep teal and steel palette, the coverall is the only saturated colour. Anamorphic lens, shallow haze, film grain, natural light, photorealistic. No text, no logos, no signage.

### 2. Planta industrial

> Cinematic wide shot inside a large industrial plant at night. One worker walking away along a steel walkway between tall pipe racks, wearing a [descrição fixa]. Warm sodium light from the left, long shadows, steam drifting low. The worker is small in the left third, the architecture carries the frame. Amber and graphite palette, the coverall is the only saturated colour. Anamorphic lens, film grain, photorealistic. No text, no logos, no signage, no flames.

### 3. Condição extrema

> Cinematic wide shot of an exposed coastal work site in cold driving rain at dawn. One worker standing still facing the weather, seen in profile, wearing a [descrição fixa], hood down. Wet concrete, grey sea, almost no colour except the coverall. The worker in the left third, the right side open sky and sea. Cold grey palette, low contrast, anamorphic lens, film grain, photorealistic. No text, no logos, no signage.

### 4. Teaser da hero (12 s, loop)

Referências: os três renders mais `EVK_05` e `EVK_06`. Quatro planos de 3 s com corte seco, no mesmo espírito do animatic atual.

> Four hard cuts, three seconds each, slow deliberate camera. Shot 1: macro of orange fibers twisting under raking light. Shot 2: extreme close-up of an orange ripstop weave, the camera gliding across the grid. Shot 3: close-up on the chest of a [descrição fixa], light sweeping across the reflective band and the zip. Shot 4: the full coverall standing on a dark studio stage, slow push in. Black background throughout, single hard key light, deep shadows, premium product film, photorealistic, no people, no text. The last frame matches the mood of the first so the loop reads as continuous.

### 5. Loop do fechamento (6 s)

Imagem inicial: `EVK_06`.

> Extreme macro of interlaced orange fibers, almost still. The fibers breathe and shift very slightly, a soft light travels across them. Dark surroundings, shallow depth of field, slow and seamless, loopable. No text.

### 6. Clipes dos ambientes (6 s cada)

Imagem inicial: o still aprovado de cada ambiente.

> Subtle living plate. The camera drifts forward very slowly. Offshore: sea moving, haze passing the lights. Plant: steam drifting, lights flickering faintly. Extreme: rain streaking sideways, cloud moving. The worker barely moves. No cuts, no new objects, loopable.

### 7. Clipes do manifesto (4 s cada)

> (a) Close-up of gloved hands closing the front zip of the coverall. (b) A worker in the coverall climbing a steel stair, shot from below. (c) Orange fabric folding in slow motion against black. Each one a single continuous shot, cinematic, photorealistic, no text.

### 8. Miniaturas do manifesto

Regenerar EVK_07 a EVK_13 nos mesmos temas dos previews atuais, em 2K, mantendo os nomes de arquivo. Depois rodar `python3 scripts/build_assets.py`.

## Como ligar no site

1. Salvar os arquivos em `public/media/v2/` (vídeos em mp4 H.264, até 6 MB cada se possível).
2. Preencher em `src/content/slots.ts`:
   - `heroFilm.src` e `heroFilm.poster`
   - `worldOffshore.src` (still) e `worldOffshore.video` (clipe), idem para os outros dois
   - `manifestoClip.clips` com os três caminhos
   - `finaleLoop.src` e `finaleLoop.poster`
3. Com `src` preenchido, a composição provisória e a etiqueta tracejada daquela cena somem sozinhas. Nos ambientes, a peça em pé também sai, porque passa a estar dentro da imagem.

## Fora desta fila

- Modelo 3D do macacão (`multi_image_to_3d` a partir das três vistas): não cotado. É o que destrava o giro real.
- Cutouts de cor reais: as recolorações locais seguem em uso.
- Trilha e som do filme: nada previsto.
