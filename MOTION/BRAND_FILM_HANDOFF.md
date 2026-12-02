# EVORK · Brand film handoff

**THE EVOLUTION OF WORK.** · master 16:9, meta 60 a 75 s · adaptação 9:16 · V01 de handoff, 02.12.2026

O filme não foi produzido nesta etapa. Este documento entrega a linguagem já provada na landing para o Human Motion (e para uma futura inteligência Cinematic, que hoje não existe no workspace).

## 1. Princípio

Um único gesto atravessa o filme: **mudança de escala**. Indústria (quilômetros) → pessoa (metros) → peça (um corpo) → trama (milímetros) → fibra. E de volta: fibra → peça → pessoa. A landing faz o mesmo no scroll. O filme faz no corte.

Regra de ouro: nenhuma imagem de fogo, resistência ou laboratório pode parecer comprovação. Os quatro objetivos são ditos por tipografia, não por simulação.

## 2. Sistema de movimento (igual ao do site)

| Token | Valor | Uso no filme |
|---|---|---|
| `evolve` | cubic-bezier(0.16, 1, 0.3, 1) | Entradas, tipo subindo da máscara |
| `weave` | cubic-bezier(0.65, 0, 0.35, 1) | Travessias, wipes, troca de vista |
| `seam` | cubic-bezier(0.3, 0, 0, 1) | Legendas e microtexto |
| Durações | 180, 480, 900, 1400 ms | 12 f, 22 f, 34 f a 24 fps para base, lento, cine |

- **Tipo**: Archivo variável, largura 125, peso 800, caixa alta. Linhas sobem de uma máscara, 90 ms de defasagem por linha. O tipo pode ficar **atrás** do produto (profundidade).
- **Eixos como significado**: peso cresce (durabilidade), peso cai (leveza), tracking abre (controle de odor), palavra parada sobre campo em movimento (resistência a chamas).
- **Empurrão**: escala exponencial, nunca linear. Match cut por cor e textura (laranja sobre laranja).
- **Direção**: movimento da esquerda para a direita e de baixo para cima. Nada volta.
- **Luz**: uma luz-chave que atravessa a peça. Sem flare, sem partícula.
- Código de referência: `LANDING/src/lib/motion.ts` e `LANDING/src/styles/hero.css`.

## 3. Estrutura (72 s de referência)

| # | Tempo | Capítulo | Imagem | Tipo na tela | Asset hoje |
|---|---|---|---|---|---|
| 1 | 0 a 8 s | Indústria | Mar escuro, plataforma ao longe, estrutura de aço. Câmera lenta, travelling para a direita | nenhum | EVK_13, 15, 14 (previews: regenerar em 16:9) |
| 2 | 8 a 18 s | Pessoas | Rosto, mãos, subida de escada, equipe caminhando. Pele natural | BUILT AROUND THE HUMAN. | EVK_09, 10, 11, 12 (previews: regenerar em 4:5 e 16:9) |
| 3 | 18 a 30 s | Matéria | Empurrão do macacão até a trama, corte para a fibra | IT STARTS WITH THE MATERIAL. | EVK_02 → EVK_05 → EVK_06 (nativos). Styleframe 03 |
| 4 | 30 a 48 s | Quatro objetivos | Quatro cartelas tipográficas, 4,5 s cada, fundos Carbon, Mineral, Graphite, laranja | DURABILITY / LIGHTWEIGHT / ODOR CONTROL / FLAME RESISTANCE | Motion puro, sem imagem. Capturas `docs/qa/desktop-07` a `10` |
| 5 | 48 a 62 s | Revelação | EVORK 01 em palco, frente, perspectiva, costas. Luz atravessa | EVORK 01. THE FIRST GENERATION. | EVK_01, 02, 03 (nativos). Styleframes 01 e 04 |
| 6 | 62 a 72 s | Assinatura | Pessoa de costas saindo de quadro, corte para o wordmark | WORK EVOLVED. | EVK_16 (preview) + wordmark A |

Versão 9:16: mesma ordem, capítulos 1 e 2 reenquadrados em retrato, capítulo 4 com a palavra quebrada em duas linhas (como no mobile do site).

## 4. Styleframes e capturas

- `BRAND/styleframes/EVORK_SF_01_HERO.png` · quadro de abertura do capítulo 5
- `BRAND/styleframes/EVORK_SF_02_HUMAN.png` · capítulo 2 (hoje folha de contato, vira tela cheia após regeneração)
- `BRAND/styleframes/EVORK_SF_03_MATTER.png` · capítulo 3
- `BRAND/styleframes/EVORK_SF_04_PRODUCT.png` · capítulo 5
- `BRAND/styleframes/EVORK_SF_05_COLLECTION.png` · variação de cores (opcional entre 5 e 6)
- `LANDING/docs/qa/desktop-01` a `05` · a sequência da hero quadro a quadro: é o animatic do capítulo 3

## 5. O que precisa existir antes de filmar

1. Ambientes 13 a 16 regenerados em 16:9 e humanos 09 a 12 em 4:5 e 16:9, individuais e em alta.
2. Macacão 01 a 03 em 4K com fundo transparente real (ou modelo 3D), para o empurrão sem perda.
3. Wordmark definitivo.
4. Texto de locução aprovado e validado contra o que a marca pode afirmar.

## 6. Som

Minimalismo industrial e atmosfera oceânica. Um pulso grave lento, metal distante, vento. Locução natural, sem tom publicitário. Um acento seco no match cut para a trama, silêncio de meio segundo antes de WORK EVOLVED. Áudio original ou licenciado. A hero do site não tem áudio.

## 7. Rascunho de locução (EN, a validar)

> Industry evolves. So should what we wear to move it. / It starts with the material. / Four objectives. One fabric. / EVORK 01. The first generation. / Work, evolved.

Nenhuma frase afirma desempenho. "Objectives" é a palavra, não "features".

## 8. Para o Human Motion

Seguir `HUMAN/Human Motion/CLAUDE.md`: detectar gerador (Higgsfield CLI ou MCP do Magnific), frame aprovado antes de animar. Usar os styleframes como referência de imagem e os tokens acima como referência de movimento. A geração é paga e não foi autorizada nesta sessão. Remotion só entra na etapa de filme, se a montagem tipográfica for feita em código.
