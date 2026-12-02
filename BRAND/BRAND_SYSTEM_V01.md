# EVORK · Brand System V01 (provisório)

02.12.2026 · direção criativa AERA · tokens em `tokens.json` · wordmarks em `wordmarks/` · styleframes em `styleframes/`

Tudo aqui é provisório até validação de nome, produto e tecido. Nenhum símbolo de marca registrada.

## 1. Ideia central

**O trabalho evolui pela matéria.** A EVORK não começa pela roupa, começa pelo tecido. Por isso o gesto que define a marca é uma **mudança de escala**: da peça (1 corpo) para a trama (o que o olho vê de perto) para a fibra (onde o comportamento é decidido). Esse gesto organiza a hero, o capítulo de material, o filme futuro e o próprio logotipo.

Três escalas, três barras: é daí que sai o E.

## 2. Wordmark: três estudos

Prancha: `wordmark-studies.png` (fonte editável em `wordmark-studies.html` e `wordmarks/*.svg`).

| Estudo | Ideia | Forças | Fragilidades |
|---|---|---|---|
| **A · Band** | E sem haste, feito de três faixas. Lê como fita refletiva, como trama e como as três escalas. O corte diagonal das faixas é o mesmo ângulo do V e das pernas do R e do K | Monograma imediato (as três faixas), funciona em uma cor, bordado, etiqueta de 24 mm e favicon. Dialoga com a etiqueta provisória que já aparece nos renders | Peso alto: em tamanhos muito pequenos pede a versão só com o monograma |
| B · Seam | Monolinha de uma agulha. O braço central do E é uma linha de pontos | Leve, elegante, nativo de bordado | Pouca presença em escala monumental e sobre fotografia. O ponto pode sumir abaixo de 12 mm |
| C · Vector | Inclinado para frente, V em laranja como dobradiça entre "evolution" e "work" | Energia, leitura de movimento | Código de sportswear, depende de duas cores, menos sóbrio para compras B2B e laboratório |

**Escolha: A · Band (confirmada pelo Tiago em 02/12/2026, ainda sem verificação jurídica de marca).** É a única que entrega símbolo, palavra e narrativa com uma só ideia, sobrevive em uma cor e conversa com o que já está nos renders, sem fingir que a peça foi produzida com o wordmark final. A decisão não é definitiva: B continua como candidata para a etiqueta interna e o Lab.

Regras de uso V01: área de respiro igual à altura de uma faixa do E; nunca aplicar contorno, sombra ou gradiente; laranja apenas sobre Carbon ou como monograma; sem ícones de escudo, engrenagem ou chama.

## 3. Cor

| Token | HEX | Papel |
|---|---|---|
| Signal Orange | `#FF6B18` | Assinatura. Produto, monograma, uma faixa por página |
| Orange Deep | `#E2530A` | O laranja sobre Mineral (contraste para tipo grande e marcas) |
| Carbon | `#141618` | Base escura, texto sobre claro |
| Carbon Deep | `#0B0D0F` | Palco do produto, rodapé |
| Graphite | `#444A50` | Superfícies e informação |
| Titanium | `#92999E` | Elementos técnicos |
| Reflect | `#D5DADE` | Faixa refletiva (motivo gráfico) |
| Mineral | `#EFEDE7` | Fundo editorial claro |
| Bone | `#F8F6F1` | Texto sobre escuro, luz de estúdio |

Refino feito sobre a paleta do briefing: o laranja puro não passa em contraste para texto pequeno sobre Mineral, então ganhou um par mais profundo; Carbon ganhou um degrau mais escuro para o palco. O site alterna capítulos Carbon, Mineral, Graphite e **um único** capítulo inteiro em laranja (resistência a chamas). O laranja nunca é banho.

## 4. Tipografia

- **Archivo variável** (eixos de largura e peso) para display e texto. **IBM Plex Mono** para dados e microtexto. As duas sob SIL OFL, self-host.
- Por que não Instrument Sans, Geist ou Space Grotesk (sugeridas no briefing): nenhuma tem eixo de largura. Na EVORK a tipografia **faz** a performance: ganha peso (durabilidade), perde peso (leveza), abre e respira (controle de odor), fica imóvel enquanto o campo se move (resistência a chamas). Isso só existe com uma fonte variável de dois eixos. Instrument Sans também é a fonte institucional da AERA, e a EVORK precisa de voz própria.
- Display: largura 125, peso 800, caixa alta **apenas** nas linhas de campanha definidas no briefing. Todo o resto em sentence case. Mono nunca abaixo de 12 px, tracking 0,06 em.

## 5. Motivos gráficos

1. **Band**: as três faixas do E e a fita refletiva como divisor.
2. **Grid**: a grade do ripstop como textura de fundo e como véu honesto sobre previews de baixa resolução.
3. **Plate**: toda imagem conceitual é uma "prancha" com número e status visível (Concept ou Preview). A limitação dos assets vira linguagem: folha de contato, não fotografia hero.

## 6. Voz

Precisa, humana, sem adjetivo de catálogo. Frases curtas. Diz o que é objetivo e o que é resultado: "O objetivo:", "Hipótese a validar:", "Documentação pendente". Nunca número comparativo, selo, norma ou promessa de segurança sem laudo. PT-BR é o idioma inicial; headlines de campanha ficam em inglês.

## 7. Fotografia e imagem

Pele natural, luz controlada, aço, mar, matéria. Produto como objeto de engenharia, em palco escuro (hero) e em palco claro (capítulo de produto). Evitar pose heroica, HUD tático, CGI plástico, fogo e simulação de teste. Toda imagem atual é conceito gerado por IA e é rotulada assim.

## 8. Narrativa (ordem dos capítulos)

Hero → Material → Performance → Humano → Produto → Cores → Setores → Sistema → Lab → Fechamento → Negócios. O material vem em segundo porque o scroll da hero termina **dentro** do tecido (ver `LANDING/docs/DECISIONS_V01.md`).

## 9. Styleframes

Cinco quadros 1920 x 1080 em `styleframes/`, gerados pela rota `/en/styleframes/<nome>` do próprio site, com os mesmos tokens e componentes: `01 HERO`, `02 HUMAN`, `03 MATTER`, `04 PRODUCT`, `05 COLLECTION`. São interface e direção de arte reais, não moodboard. Servem de contrato visual para o filme.

## 10. Anti-padrões

Template SaaS, cards com ícone, glassmorphism, partículas, verde de "aprovado", estética militar, tudo preto, caixa alta em parágrafo, tracking largo em título, laranja em texto pequeno, preview ampliado em tela cheia.
