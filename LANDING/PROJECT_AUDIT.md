# EVORK · Auditoria do projeto (Fase A)

02.12.2026 · sessão 01 · referência: `EVORK_MASTER_BRIEF_V01.md`

## 1. O que existe no workspace

| Pasta | Conteúdo real | Uso nesta sessão |
|---|---|---|
| `EVORK_MASTER_BRIEF_V01.md` | Briefing central | Lido na íntegra, é a fonte de verdade |
| `ASSETS/` | Pacote EVORK_ASSETS_V02 direto na raiz: 26 PNG, `README.md`, `manifest.json` | Fonte única de imagens. Originais intocados |
| `REFERENCES/` | Moodboard `Sistema Workwear EVORK em Ação.png` (painel V01, 1199 x 1312) e foto Summit `sbc1018-front…webp` | Só referência. Nenhum dos dois é usado no site |
| `HUMAN/` | Human Carroussel, Human DNA, Human Images, Human Motion, Human Social, Human Team | Instruções lidas. Nada foi alterado |
| `new-3d-landbase/` | Base Next.js 16 + React 19 + Tailwind v4 + Lenis + Framer Motion, com `intelligence/` | Copiada para `LANDING/`. Original intocado |
| `BRAND/`, `LANDING/`, `MOTION/`, `3D/`, `TECHNICAL_DOCUMENTS/` | Vazias no início | Preenchidas nesta sessão, exceto `3D/` e `TECHNICAL_DOCUMENTS/` |

## 2. O que o briefing esperava e não está no workspace

- **Vídeo HUMAN de referência**: não há cópia local em `REFERENCES/`. O link do Dropbox não foi aberto (o briefing manda priorizar a cópia local e seguir sem bloquear). A referência de interatividade e motion foi traduzida a partir do briefing e das instruções do Human Motion.
- **HUMAN Landingbase e HUMAN Cinematic**: não existem como pastas. A função de "landingbase" é cumprida pela `new-3d-landbase/intelligence`. O handoff do filme foi escrito para o Human Motion, que é o que existe.
- **Modelo 3D (GLB/GLTF)**: não existe. `3D/` segue vazia. A hero roda no modo 2.5D previsto no briefing.
- **PNG com transparência real**: não existe. Os recortes usados foram derivados por script a partir do fundo escuro dos renders.
- **Laudos, composição, CA, certificações, telefone, e-mail, endereço**: nada fornecido. Nada foi inventado.

## 3. Inteligências HUMAN: o que cada uma pede

- **Human DNA**: conduz um briefing conversado e gera `DNA.md` e `DNA.pdf`. Não foi executada (exige entrevista com a marca). O `BRAND/BRAND_SYSTEM_V01.md` segue a mesma lógica de camadas (estratégia, voz, sistema visual, fotografia, anti-padrões) e pode alimentar o DNA formal depois.
- **Human Images e Human Motion**: geram imagem e vídeo por Higgsfield CLI ou MCP do Magnific. São serviços pagos: não foram chamados (briefing §5 e §9). Os prompts e planos ficam prontos no handoff.
- **Human Team, Social, Carroussel**: fora do escopo da V01.
- **new-3d-landbase/intelligence**: persona, pipeline e portão de qualidade seguidos. Regras técnicas do `CLAUDE.md` da base respeitadas (rAF único, escrita por ref, listener passivo, Lenis Safari-safe e desligado em reduced motion, `turbopack.root` fixado).

## 4. Assets: verificação contra o manifesto

Dimensões conferidas arquivo a arquivo pelo `scripts/build_assets.py` (falha se divergir).

| Grupo | IDs | Status | Largura nativa |
|---|---|---|---|
| Produto | 01, 02, 03 | Nativo individual | 1024 x 1536 |
| Cores | 04 | Nativo individual | 1672 x 941 |
| Materiais | 05, 06 | Nativo individual | 1122 x 1402 |
| Materiais | 07, 08 | Preview | 254 a 327 px |
| Humano | 09 a 12 | Preview | 296 a 338 px |
| Ambientes | 13 a 16 | Preview | 281 a 338 px |
| Coleção | 17 a 20 | Preview | 281 a 307 px |
| Alternativas | ALT 01 a 06 | Nativo individual | 1024 a 1199 px |

Observações de continuidade: os renders 01 a 03 trazem uma etiqueta provisória "EVORK" com o E estilizado; as alternativas 01 a 03 são sem marca e têm proporção diferente, por isso não entram na V01. O moodboard mostra um close de perspectiva que não corresponde ao EVK_02 entregue.

## 5. Stack e onde o site foi implementado

- Site em `LANDING/` (cópia da base, sem `node_modules` nem `.next`, com `npm ci` próprio).
- Next.js 16.2.2 (App Router, Turbopack), React 19.2, TypeScript, Tailwind v4 (só preflight e tokens), Lenis, Framer Motion (apenas `MotionConfig`).
- **Nenhuma dependência nova.** Sem GSAP, sem Three.js: não havia modelo que justificasse.
- Fontes: Archivo variável e IBM Plex Mono via `next/font` (OFL, self-host).
- Porta local: 3090 (`.claude/launch.json` na raiz do projeto).

## 6. Riscos e limitações encontrados

1. **Git**: `git rev-parse` resolve para a HOME do usuário (repositório acidental). Nada foi commitado. Recomendo `git init` dentro de `EVORK/` antes do primeiro commit.
2. **14 de 20 imagens são previews de ~300 px**: tratadas como "plates" em tamanho nativo, nunca em tela cheia.
3. **Sem endpoint de contato**: o formulário valida e declara que não está conectado.
4. **Nome sem liberação jurídica**: nenhum uso de símbolo de marca registrada.
