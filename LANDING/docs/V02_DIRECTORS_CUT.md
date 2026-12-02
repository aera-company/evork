# EVORK V02 · director's cut

Data: 03/12/2026. Intervenção sobre a V02 a partir do briefing "Global brand experience".
Fallback: a versão anterior está na tag `v02-base`, e a V01 editorial continua em `/pt/v01`.

## O que entrou

| Capítulo | Arquivo | O que faz |
|---|---|---|
| Hero | `HeroFilm.tsx`, `FilmButton.tsx` | Loop calmo em vídeo, com a nova linha de apoio e o botão "Assistir ao filme", que abre o teaser de 32 s com som (vertical no celular) |
| Manifesto | `Manifesto.tsx` | Colagem refeita com as fotos editoriais de campanha |
| Tecnologia de performance | `Performance.tsx` | Os quatro diferenciais, um por tela, em painéis que deslizam um sobre o outro: leveza e conforto, controle de odores, resistência a chamas, durabilidade |
| Performance humana | `HumanMoment.tsx` | Uma fotografia em tela cheia, laranja sobre laranja. É o único bloco de cor forte da página |
| EVORK 01 | `ProductScene.tsx` | O scroll tece a peça: 85 quadros do take de tecelagem controlados pela rolagem, com passagem para as três vistas e as cores |
| Custo de uso | `Tco.tsx` | Capítulo claro, mineral. Argumento de custo total e um simulador que só faz conta com o que o visitante digita |
| Fechamento e rodapé | `Finale.tsx`, `Footer.tsx` | O monograma assenta em laranja, e as três faixas do E acendem no rodapé |

## Decisões

- **Hero continua em vídeo.** O briefing pedia o macacão 2.5D com resposta ao mouse; isso já foi tentado na V01 e a decisão de 02/12 foi abrir com vídeo. A interação foi para a cena do EVORK 01, onde o scroll tece a peça.
- **O "3×" não está no site público.** Não há laudo, produto de referência nem condição de lavagem definidos. O painel de durabilidade usa "Built for more." sem o multiplicador. Com `NEXT_PUBLIC_EVORK_INTERNAL=1` o painel mostra o 3× marcado como número informado e validação pendente, para uso interno.
- **Resistência a chamas sem fogo.** O painel usa calor, aço e vapor de uma planta. Nenhuma chama, nenhum ensaio simulado, nenhuma sugestão de peça à prova de fogo.
- **Controle de odores sem molécula.** Só a estrutura do tecido em macro.
- **Atributos como desenvolvimento.** Os quatro textos falam em foco e território de desenvolvimento, com uma única nota de validação no fim do capítulo, em vez de avisos espalhados.
- **Simulador sem dado da EVORK.** Os cenários se chamam A e B, os números iniciais são um exemplo declarado e a conta é: peças × preço × 12 ÷ vida útil em meses.
- **Sentence case** mantido nos títulos. As linhas de marca em inglês ficam como são.
- **Etiquetas de mídia pendente** agora ficam desligadas no site publicado (`NEXT_PUBLIC_SHOW_SLOTS=1` liga).

## Naming da tecnologia têxtil (proposta, não publicada)

Três caminhos para o nome da plataforma de tecido. Nenhum foi verificado em base de marcas, e nenhum aparece no site.

1. **EVORK Weft**: a palavra para o fio da trama. Curta, técnica, diz de onde vem a inovação. Declina bem: Weft Light, Weft Shield.
2. **EVORK Lattice**: a grade visível do tecido como assinatura. Lê como estrutura e engenharia.
3. **EVORK Tessera**: a peça de um mosaico. Fala de sistema, de partes que se encaixam, e soa menos óbvio.

## O que não entrou, e por quê

- **Hotspots e microinformações técnicas na hero**: disputariam com o vídeo e com o lockup.
- **Reforma visual do catálogo e das categorias** (Technical shirts, Performance pants, Outerwear, Future protection systems): a arquitetura existe, a direção de arte das páginas internas fica para a próxima rodada.
- **Revisão integral de copy** das páginas internas e do formulário: a home foi revista; catálogo, produto e contato mantêm o texto da V01.
- **Modelo GLB**: a cena do produto continua preparada para receber, mas segue em três vistas.

## Assets a substituir na próxima rodada

- Ambientes (offshore, planta, condição extrema) em 4K: hoje estão em 1344×768 com clipe em 1080p.
- Fotografia humana em tela cheia para outros perfis: hoje há uma figura masculina, quase sempre de costas. O briefing pede diversidade de perfis.
- Renders reais das cores carbono, marinho e grafite nas três vistas: hoje são recolorações locais, exceto a foto editorial em marinho.
- Peças das linhas conceito com a mesma direção de arte das editoriais.

## Pontos de atenção

- **Trilha do teaser**: o filme usa `Mechanical Revelation`. O mp3 não vai para o repositório, mas a música está embutida no vídeo publicado. Licença de uso público confirmada pelo responsável em 03/12/2026.
- **Peso**: a cena do produto baixa 85 quadros (2,3 MB) quando se aproxima da tela, e o teaser (12 MB, ou 6,6 MB no celular) só é pedido no clique.
- **Não medido**: Core Web Vitals, Safari e iOS reais, leitor de tela.
