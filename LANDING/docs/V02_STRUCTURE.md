# EVORK V02 · estrutura

Data: 02/12/2026. Objetivo: case da AERA para apresentar a visão da marca.
Referência: `REFERENCES/ref_landing_melissa.mov` (landing Melissa + Dendezeiro). A mecânica foi traduzida, a forma é da EVORK.

A V02 é a home (`/pt`, `/en`). A V01 editorial ficou preservada em `/pt/v01` e `/en/v01`.
Nada foi gerado por IA nesta etapa: só os renders nativos do pacote, composições em CSS e recolorações locais.

## As seis cenas

| # | Cena | Arquivo | Ideia de interação | O que é provisório |
|---|---|---|---|---|
| 1 | Hero | `src/components/v2/HeroFilm.tsx` | Assistir. Vídeo em tela cheia com o lockup por cima | Loop calmo de 12 s em quatro planos (fios viram trama, a malha é tecida, o trabalhador entra na luz e segue pela planta), montado em `MOTION/hero-film` (composição `HeroLoop`). No celular entra a versão vertical. Sem som |
| 2 | Manifesto | `Manifesto.tsx` | Uma frase. A colagem flutua e passa pela câmera | Três clipes de 4 s no quadro central (escada, zíper, tecido) |
| 3 | Conceito | `Concept.tsx` | O parágrafo acende palavra por palavra | Disco de fibra em CSS no lugar de um objeto 3D |
| 4 | Ambientes | `Worlds.tsx` | Mergulho em três mundos: offshore, planta industrial, condição extrema | Imagens geradas em 02/12 no Magnific gratuito, 1344×768: refazer em 4K. Os três têm clipe em 1080p (MAGI-2) sobre o still |
| 5 | EVORK 01 | `ProductScene.tsx` | A peça nasce da trama, mostra três vistas, troca de cor e a câmera atravessa o tecido até a fibra | Três vistas estáticas no lugar do giro; cores recoloridas localmente |
| 6 | Fechamento | `Finale.tsx` | O monograma de três faixas se forma em partículas | Loop de fibra em vídeo (MAGI-2) |

Depois das cenas vem o formulário B2B (o mesmo da V01, em tema escuro). Catálogo e página do EVORK 01 continuam a um clique.

## Slots de mídia

Fonte única: `src/content/slots.ts`. Preencher `src` (e `poster` nos vídeos) troca a composição provisória pela mídia real, sem mexer em componente.
As etiquetas tracejadas na tela mostram o que falta. Para apresentar sem elas: `NEXT_PUBLIC_SHOW_SLOTS=0 npm run dev -- -p 3090`.

| Slot | Cena | Formato | Observação |
|---|---|---|---|
| `V2_HERO_FILM` | 1 | Vídeo 16:9, 1920×1080, 10 a 15 s em loop, mp4 + webm | Com trilha, o botão de som já existe |
| `V2_MANIFESTO_CLIP` | 2 | 3 clipes 4:5, 1080×1350, 3 s cada | Preencher `clips` com os três caminhos |
| `V2_WORLD_OFFSHORE` | 4 | Imagem 16:9, 2880×1620, mais clipe de 6 s | `src` para o still, `video` para o clipe |
| `V2_WORLD_PLANT` | 4 | idem | |
| `V2_WORLD_EXTREME` | 4 | idem | |
| `V2_PRODUCT_TURN` | 5 | Giro 360° em 72 quadros com alpha, ou GLB | Exige um renderizador novo no lugar das três vistas |
| `V2_FINALE_LOOP` | 6 | Vídeo 16:9, 1920×1080, macro de fibra, 8 s em loop | |

Além dos slots, a lista de assets que a direção pede:

- Três cutouts de cor reais por vista (carbono, marinho, grafite) para substituir as recolorações de `scripts/build_variants.py`.
- Clipes curtos de produto para os cards dos ambientes.
- De 20 a 30 retratos de campanha em 4:5, se a parede arrastável entrar numa próxima versão.
- Regenerados em 02/12 no Magnific gratuito: 08, 09, 11, 12, 13, 14, 15, 17, 18 e 19 (entre 1024 e 1344 px de largura). Entram no site por `src/content/assets.v2.json`, sem alterar o pacote original. Ainda em preview: 07, 10, 16 e 20.

Ordem recomendada de produção: modelo 3D do macacão primeiro, porque giro, cores, planos do filme e clipes saem dele e isso garante a mesma peça em tudo.

Fila de geração, prompts e custos: `docs/V02_GENERATION_PLAN.md`.

## Decisões

- **Sentence case** em todos os títulos da V02. Caixa alta só no wordmark e nos rótulos em mono.
- **Sem preço**: no lugar, "Sob consulta" e "Solicitar proposta".
- **Sem claims**: as frases dos ambientes são de atmosfera, sem promessa de proteção ou desempenho. Os três atributos da peça são elementos visíveis do render.
- **Cores**: recolorações locais do render laranja, declaradas na interface. Não são renders novos.
- **Sem giro falso**: três vistas estáticas, declaradas na interface.
- **Parede arrastável e colagem de objetos 3D** da referência ficaram de fora: são a assinatura mais reconhecível dela e a parte mais cara em imagens.
- **Performance**: um listener de scroll e um rAF para a página inteira, escrita por ref, estado React só em mudança de etapa. O canvas do fechamento só roda quando está na tela.
- **Reduced motion**: nenhuma cena fica presa; tudo vira layout estático legível.

## Celular

- A hero tem corte vertical próprio (`hero-mobile.mp4`, 810×1440, 2,3 MB) e pôster vertical.
- Ambientes e fechamento usam clipes em 720p (`*-m.mp4`, de 0,6 a 1,1 MB).
- `LazyVideo` só pede o arquivo quando o vídeo chega perto da tela, pausa quando sai, e não carrega nada com movimento reduzido ou economia de dados. Nos ambientes só o atual e o próximo carregam.
- Medido em emulação de celular: 4,9 MB de vídeo na abertura (hero mais os três clipes do manifesto), contra cerca de 17 MB se tudo carregasse.
- Se o sistema bloquear autoplay (modo de pouca energia do iPhone), ficam os pôsteres.

## Verificação

- `npm run build`, `npm run lint` e `npx tsc --noEmit` passam.
- Capturas em `docs/qa/v2/` (desktop 1440×900, celular 390×844, wide, reduced motion): `node scripts/capture.mjs v2`.
- Não medido: Core Web Vitals, Safari e iOS reais, leitor de tela. Medir no Safari antes de sexta, com atenção à cena 5 (máscaras e escala grande).

## Limitações conhecidas

- A hero é uma montagem em loop, sem som. Trilha e o filme da marca ficam para a produção.
- Ritmo da hero: nenhum corte dura menos de 0,24 s e os dois macros de tela cheia foram escurecidos, para ficar abaixo do limite de flashes. Com reduced motion, só o pôster aparece.
- Os ambientes estão em 1344×768 (modo gratuito do Magnific), abaixo da tela em monitores grandes. Originais em `ASSETS/v2/`.
- A troca de cor depende de `@property` e `color-mix`: em navegadores antigos o fundo troca sem transição.
- O número de capítulo do formulário ("11") vem da V01.
