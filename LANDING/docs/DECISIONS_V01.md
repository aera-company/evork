# EVORK Landing V01 · decisões, QA, limitações e próximos passos

02.12.2026

## 1. Decisões de direção

1. **Ordem narrativa diferente da tabela do briefing.** O briefing lista Human como capítulo 02 e, ao mesmo tempo, pede que o scroll da hero termine em match cut na macro do tecido. As duas coisas não cabem. Prevaleceu a coreografia: Hero → Material → Performance → Human → Produto. O humano chega depois dos quatro objetivos, como resposta a eles.
2. **Hero em 2.5D declarado.** Não há GLB. A hero usa os três renders como recortes com alpha, com tipo monumental atrás da peça, luz-chave que segue o cursor mascarada no tecido, inclinação contida com amortecimento e reflexo no piso. A interface diz "Composição 2.5D, não é um modelo 3D". Os três ângulos trocam por botão (frente, perspectiva, costas). Não existe rotação 360°.
3. **Mudança de escala como assinatura.** Peça → trama → fibra. O empurrão usa escala exponencial (velocidade percebida constante). A macro entra em tela cheia só durante o movimento e contrai para uma prancha em resolução nativa: imagem ampliada nunca é estado de repouso.
4. **Performance por tipografia variável**, não por cards nem por imagem de teste. Nenhuma simulação de fogo ou laboratório.
5. **Previews tratados como folha de contato.** As 14 imagens de ~300 px aparecem no tamanho nativo, com grade de ripstop e etiqueta "Preview". Os capítulos Humano, Setores e Sistema são conduzidos por tipo.
6. **Produto em palco claro.** Os recortes permitiram tirar o macacão do fundo escuro no capítulo 05: contraste com a hero e leitura de produto de design.
7. **Caixa alta só nas linhas de campanha** do briefing. Demais títulos e textos em sentence case, sem travessões.
8. **Idioma**: `/pt` é o padrão (`/` redireciona), `/en` espelha tudo. Strings em `src/content/i18n`.

## 2. Arquitetura

```
src/
  app/[locale]/            layout (fontes, metadata, hreflang), landing
  app/[locale]/products/   catálogo com filtro real por categoria
  app/[locale]/products/[slug]/   página de produto (só EVORK 01 tem página)
  app/[locale]/styleframes/[frame]/   cinco quadros 16:9 (noindex)
  content/assets.ts        mapa central: id, src, dimensões, status, alt, uso
  content/catalog.ts       produtos, vistas, hotspots, cores, slot para modelo 3D
  content/i18n/            en.ts (contrato), pt.ts, index.ts
  components/product/      ProductExperience, ProductGallery, ColorSelector, ProductSpecs, CatalogGrid
  components/sections/     HeroSequence, MaterialSequence, PerformanceStory, HumanStory,
                           ProductReveal, ColorSystem, IndustryStory, Collection, Lab, Closing, Contact
  components/ui/           Chapter, Headline, Plate, Reveal, ScrollVar
  lib/motion.ts            easings, durações e a linha do tempo da hero
  lib/scroll.ts            um listener passivo + um rAF para a página inteira
scripts/build_assets.py    originais → WebP + recortes + manifesto gerado
scripts/capture.mjs        capturas (styleframes, QA) via Chrome, sem dependências
```

**Troca futura por GLB**: `ProductExperience` recebe `views`, `view`, `interactive` e `model`. Quando `catalog.ts` tiver `model: { src, format }`, monta-se o canvas dentro de `.px__rig` e o renderer em camadas vira fallback. A página não muda.

**Substituir um preview**: trocar o PNG em `ASSETS/` mantendo o ID, atualizar `manifest.json`, rodar `python3 scripts/build_assets.py`.

## 3. Rodar

```bash
cd LANDING
npm install
npm run dev -- -p 3090      # http://localhost:3090  (redireciona para /pt)
npm run build && npm start -- -p 3090
npm run lint
python3 scripts/build_assets.py        # regenera derivados (Pillow, numpy, scipy)
node scripts/capture.mjs styleframes   # BRAND/styleframes + public/og.jpg
node scripts/capture.mjs qa            # docs/qa
```

Variáveis opcionais: `NEXT_PUBLIC_SITE_URL` (domínio de produção para canonical e Open Graph) e `NEXT_PUBLIC_CONTACT_ENDPOINT` (liga o envio do formulário por POST JSON).

## 4. QA executado nesta sessão

| Verificação | Resultado |
|---|---|
| `npm run build` | Passou. 18 páginas estáticas (pt e en: landing, catálogo, EVORK 01, 5 styleframes) |
| `npm run lint` | Limpo |
| `tsc --noEmit` | Limpo |
| Console do navegador | Sem erros |
| Capturas desktop 1440 x 900 | 18 momentos da história + catálogo + produto, em `docs/qa/desktop-*` |
| Capturas mobile 390 x 844 (2x) | Os mesmos, em `docs/qa/mobile-*` |
| Capturas 768 x 1024 e 1920 x 1080 | Hero, material, produto, cores, em `docs/qa/tablet-*` e `wide-*` |
| Overflow horizontal | Nenhum em 1440 e no mobile emulado |
| Sequência da hero | Repouso, giro, empurrão, match cut, prancha, fibra: conferidos por captura |
| Luz e inclinação pelo cursor | Funcionando (variáveis e transformação conferidas com hover real) |
| Botões de vista | Funcionando, com `aria-pressed` |
| Seletor de cores | Funcionando nas quatro cores |
| Zoom e hotspots do produto | Funcionando |
| Troca de idioma | `/pt` ↔ `/en`, `lang` do documento acompanha |
| Links internos e âncoras | Todos respondem 200, todas as âncoras existem |
| Formulário | Validação bloqueia vazio e e-mail inválido. Sem endpoint: mostra "não conectado", nada é enviado, permite copiar |
| Reduced motion | Layout estático sem pin conferido por captura (`desktop-30-reduced-motion.jpg`) |
| Semântica | Um `h1` por página, toda imagem com `alt`, foco visível, alvo mínimo de 44 px |

**Não medido**: LCP, CLS e INP (sem Lighthouse nesta sessão), Safari e iOS reais, leitor de tela, navegação completa só por teclado. Nenhuma métrica de desempenho é declarada.

## 5. Limitações conhecidas

- Recortes do macacão são derivados por limiar do fundo escuro. Há um ajuste manual para o bolso em tela do render 01 e pequenas imperfeições de borda visíveis em zoom alto sobre fundo claro.
- Hotspots foram posicionados a olho sobre renders conceituais.
- Previews ficam suaves em telas 2x mesmo no tamanho nativo.
- No empurrão da hero o render passa de 1x. É transitório e coberto pelo match cut, mas um render 4K resolveria de vez.
- O header troca de tom por capítulo; dentro de alguns capítulos de transição pode haver um instante de contraste baixo.
- `metadataBase` aponta para localhost até existir domínio.
- O menu mobile não prende o foco (fecha com Esc e fica `inert` quando fechado).

## 6. Status por item do briefing

- **3D**: inexistente. Modo 2.5D em produção, interface pronta para GLB.
- **Formulário**: não configurado, declarado na interface.
- **Catálogo**: 1 produto real com página, 4 linhas conceituais rotuladas e sem link.
- **Certificações, patentes, laudos, números**: nenhum.
- **Deploy, Git, serviços pagos**: nada publicado, nada commitado, nenhuma API paga chamada.

## 7. Próximos passos, em ordem

**P0**
1. Validar desenho real do macacão, titularidade do tecido, propriedades e situação jurídica do nome.
2. Avaliar a V01. Wordmark A · Band confirmado pelo Tiago em 02/12/2026; falta a verificação jurídica de marca.
3. Regenerar 07 a 20 individualmente: ambientes 16:9, retratos 4:5, macros em alta. É o maior ganho visual disponível.
4. `git init` próprio em `EVORK/` (hoje o Git resolve para a HOME).

**P1**
5. Renders 01 a 03 em 4K com alpha real e, depois, modelo GLB com materiais PBR.
6. Endpoint de contato autorizado e texto de privacidade revisado.
7. Medir Core Web Vitals e testar em Safari e iOS reais.
8. Nome da tecnologia do tecido e conteúdo do Lab quando houver laudo.

**P2**
9. Catálogo ampliado, páginas das linhas, fichas técnicas para download.
10. Brand film a partir de `MOTION/BRAND_FILM_HANDOFF.md`.
