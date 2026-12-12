# Modelo interativo dos ODS na Home

## Escopo e referência

Prévia local autorizada em 12/12/2026, antes de Explore o portfólio. A apresentação SDG_Wedding_Cake_Animado.pptx foi consultada como referência de sequência: ícones dos 17 objetivos, disco compacto e abertura em camadas. O arquivo original, suas capturas de tela e animações nativas não foram copiados para o repositório.

O desenho vetorial é uma implementação própria do modelo conceitual, sem incorporar a ilustração EPS ou animação distribuída por Azote. A origem conceitual é creditada ao Stockholm Resilience Centre e à proposta de Johan Rockström e Pavan Sukhdev: [fonte primária](https://www.stockholmresilience.org/research/research-news/2016-06-14-how-food-connects-all-the-sdgs.html). A ilustração original indicada nessa página possui licença CC BY-ND 3.0; não se declara o nosso desenho como arquivo ou animação oficial dessa entidade.

## Agrupamento

| Camada | Objetivos |
|---|---|
| Biosfera | 6, 13, 14, 15 |
| Sociedade | 1, 2, 3, 4, 5, 7, 11, 16 |
| Economia | 8, 9, 10, 12 |
| Parcerias | 17, acima da estrutura |

A figura apresenta a estrutura geral da agenda. Dimensões, cores de sombra, espessuras e posições não medem contribuição pessoal, financiamento, impacto ou intensidade. Não há associação automática a projetos, publicações ou estudantes. Os destaques específicos da atuação do titular precisam de revisão posterior. A introdução conecta ciência experimental, modelagem e avaliação; não atribui graus ou classificações formais de transdisciplinaridade aos projetos.

## Conteúdo e código

- content/sdgs.json: 17 nomes em quatro idiomas, cores, camadas, ícones locais e destinos oficiais. Campos extras de associação pessoal são rejeitados pelo validador.
- content/translations.json: interface, explicações e atribuições EN/PT/FR/ZH.
- scripts/sdg_diagram.py: validação, geometria, desenho SVG e HTML estático.
- site/sdg-cake.js: reprodução de nove segundos, interpolação das posições e exploração.
- scripts/page_layout.py: seção sustainable-development pertence somente à Home, antes do diretório. Scripts data/sdgs.js e sdg-cake.js são restritos a index.html.
- site/assets/sdgs/: 68 PNGs, 17 por idioma, preservados sem edição.

## Ícones e créditos

EN, FR e chinês simplificado: [Open SDG](https://open-sdg.org/translations-un-sdg/), URLs https://open-sdg.github.io/translations-un-sdg/assets/img/goals/{en,fr,zh-Hans}/{1..17}.png . O locale público do site continua zh, enquanto o arquivo de origem usa zh-Hans.

Português brasileiro: PNGs dos ODS disponibilizados pelo Tribunal Regional do Trabalho da 7ª Região, https://www.trt7.jus.br/images/ODS/ods01.png até ods17.png. Nome/link acessível do objetivo é sempre localizado, e os ícones trocam de arquivo quando o idioma muda.

[Materiais e orientações das Nações Unidas](https://www.un.org/sustainabledevelopment/news/communications-material/). Sem emblema da ONU ou declaração de aprovação institucional. O drawer Fontes e modelo contém atribuição, links e aviso de não aprovação da ONU nos quatro idiomas. O pacote de iconografia temática UNSD-FCDO foi consultado, mas não usado: aqueles símbolos não substituem os ícones oficiais dos 17 objetivos. Nenhum stock photo ou material de terceiros das apresentações foi incluído.

## Movimento e acessibilidade

A reprodução começa quando o diagrama entra na área visível e ocorre uma única vez. Estados: grade inicial, círculo/disco compacto e estrutura aberta. Há pausa/continuação e repetição; mudar de aba pausa o percurso. Selecionar objetivo/camada ou focar um objetivo pelo teclado interrompe o movimento e abre a estrutura. A animação não repete em loop.

prefers-reduced-motion apresenta a estrutura aberta e oculta os controles de movimento. Sem JavaScript, o modelo aberto, os 17 ícones e links oficiais continuam disponíveis; os filtros de exploração e replay permanecem ocultos. No móvel, os ícones terminam em grade abaixo do desenho para manter alvos legíveis e separação; não são comprimidos nas laterais do bolo.

O estado selecionado e o idioma são independentes: alternar idioma preserva a seleção e a fase. Filtros são botões nativos; os objetivos são links com nomes completos acessíveis. O painel tem aria-live polido. O botão do objetivo selecionado leva à página correspondente da ONU; nenhum projeto do titular é sugerido por inferência.

## Validação

141 testes Python, build --check e build aprovados. tests/test_sdgs.py verifica os 17 objetivos, camadas, 68 arquivos locais, traduções, rejeição de vínculos inferidos/URLs e fallback estático. Auditoria Chrome cobre grade/disco/abertura, pausa/continuação, interrupção por teclado, idiomas, 68 imagens decodificadas nas respectivas línguas, seleção e telas 320–1920. Capturas desktop, móvel e três fases foram conferidas fora do repositório. Sem alteração dos importadores, mapas, catálogos acadêmicos ou publicação remota.


## Refinamento visual dos ODS — prévia local, 12/12/2026

Versão anterior preservada fora do repositório em C:\Users\edama\.codex\visualizations\2026\11\08\01a1baec-22a1-79a2-936f-37cd4912ab79\sdg-approved-v1-20261212-155726, com source/, dist/ e manifest.json de hashes. Essa cópia permite comparação e restauração seletiva; não deve substituir alterações posteriores indiscriminadamente.

A pedido do titular: superfícies próprias dos discos em tons de floresta, verde-azulado e sálvia; as cores originais em content/sdgs.json e os 68 ícones oficiais permanecem intactos. Removida a dessaturação CSS dos ícones. Espessura geométrica de 18 para 18,9 unidades (+5%) e paredes internas posteriores sombreadas, além das faces externas. Cores e dimensões continuam sem significado quantitativo.

Tipografia ampliada nos controles, filtros, explicações, fontes e rótulos do desenho. Ícones maiores, posições mais espaçadas e grade móvel de quatro colunas. Rótulos de camadas mantêm pelo menos 15 px físicos no celular; Economia sobe sobre o disco para não ocupar o furo estreito. Lista expansível com os 17 nomes completos, traduzidos, oferece leitura textual e seleção por teclado; sem JavaScript conserva links oficiais. Estado selecionado e idioma preservados.

Arquivos funcionais: scripts/sdg_diagram.py, site/sdg-cake.js, site/styles.css e content/translations.json. Regressões em tests/test_sdgs.py e tests/browser_navigation.cjs. 143 testes Python, build --check, build e auditoria Chrome das seis páginas aprovados, incluindo EN/PT/FR/ZH, teclado/toque e larguras 320–1920. Capturas conferidas em desktop e celular, fora do repositório. Apenas prévia local; nenhum envio ou publicação.


## Caixinhas ODS e espaçamento — prévia local, 12/12/2026

Por solicitação do titular, caixinhas do diagrama recebem tratamento visual verde via CSS (grayscale e composição de luminosidade sobre fundo verde), sem modificar os 68 PNGs ou as cores catalogadas. A seleção mostra o PNG original, sem filtro, no painel informativo, trocando idioma e destino juntamente com a seleção. Selecionar camada ou Todos oculta o ícone individual. O tratamento do diagrama é adaptação visual, não nova iconografia oficial.

Diagrama ampliado de 600 para 680 unidades de altura, com mais distância entre Sociedade e Biosfera e entre as oito caixinhas de Sociedade. Posições estáticas e animadas, proporções móveis e eixo ajustados conjuntamente. Mantidos animação, controle de movimento, teclado, títulos e quatro idiomas. Arquivos: scripts/sdg_diagram.py, site/sdg-cake.js, site/styles.css e tests/browser_navigation.cjs. 143 testes Python e build --check aprovados; auditoria de navegador e capturas registradas na entrega. Nenhuma publicação.


## Página ODS independente e quatro destaques — prévia local, 12/12/2026

O titular confirmou destaque colorido somente para os ODS 7 (energia), 9 (inovação), 12 (consumo e produção responsáveis) e 13 (ação climática). Seleção editorial em content/sdg_highlights.json, validada no build e aplicada no HTML estático; cores oficiais permanecem desde a grade inicial até o estado aberto, também com movimento reduzido e sem JavaScript. Os outros 13 ficam verdes. O ícone selecionado no painel continua na cor original em todos os objetivos. Não se presume aprovação dos ODS 4, 6, 11, 17 nem dos textos/vínculos específicos propostos em SDG_CONTRIBUTIONS_REVIEW.md; painéis de evidências permanecem para etapa posterior.

A pedido posterior do titular, a experiência foi retirada da Home e movida integralmente para sustainability.html, com entrada SDGs/ODS/ODD/可持续发展目标 após Tools. Home mantém apenas hero/nuvem e diretório anterior, sem bloco ODS, sem novos cartões e sem scripts/dados ODS. Sete páginas geradas por scripts/page_layout.py; preservados conteúdo, animação, seletores, idioma entre páginas, canonical e sitemap. site/page-navigation.js redireciona o antigo #sustainable-development para o novo destino. Template, testes de propriedade de seções/scripts e navegação foram atualizados. Prévia local apenas; nenhuma publicação.

Validação: 144 testes Python, build --check e build aprovados. Auditoria de navegador cobre sete páginas, quatro idiomas, grade colorida, teclado/toque, redirecionamentos e larguras 320–1920. Fontes acadêmicas e importadores preservados.


## Nove ODS e revelação final; apresentação acadêmica — 12/12/2026

Titular confirmou adicionalmente ODS 4 (ensino na universidade pública), 5 (incentivo às mulheres em STEAM), 6 (pesquisa doutoral em sistemas de tratamento de água), 11 (poda e metabolismo urbano com valorização energética de resíduos) e 17 (parcerias acadêmicas e industriais). Esses fundamentos foram informados pelo titular; não foram inventados nomes de estudantes, projetos ou empresas. Catálogo sdg_highlights.json agora contém 4, 5, 6, 7, 9, 11, 12, 13, 17. Demais objetivos verdes. Afirmações de acesso universal, impacto medido ou detalhes de vínculos não foram acrescentadas ao painel.

Todas as caixinhas começam esverdeadas; as nove aprovadas assumem cores oficiais somente ao completar a animação, controladas por data-colors-revealed em sdg-cake.js e CSS. Replay reinicia verdes; pausa e mudança de idioma não antecipam a revelação. Interrupção por interação/teclado e redução de movimento apresentam diretamente a estrutura concluída, com cores. Sem JS, fallback aberto colorido. Legenda revista em quatro idiomas, testes atualizados para grade/disco verdes e revelação final.



## Painel ODS: explicação e contribuição — prévia local, 12/12/2026

A pedido do titular, removidos a instrução Selecione um objetivo ou uma camada e os cinco filtros de camadas. Painel alinhado ao topo e iniciado em ODS 6, mantendo Uma perspectiva de sistema, ícone original, título e link ONU. Seleção ocorre pelos 17 ícones ou índice de nomes; não apaga/diminui outros objetivos. Cada objetivo tem explicação própria, substituindo o texto genérico de sua camada.

Novo content/sdg_contributions.json mantém 17 explicações e nove parágrafos de contribuição EN/PT/FR/ZH, somente para 4, 5, 6, 7, 9, 11, 12, 13 e 17. Textos amplos baseados nas confirmações do titular e escopo dos catálogos: ensino na universidade pública, mulheres em STEAM, tratamento de água, bioenergia, modelagem, metabolismo urbano/poda, valorização de resíduos, avaliação climática e cooperação. Sem nomes de alunos, empresas, novos vínculos, resultados quantificados, promessas de desempenho ou ligações específicas inferidas. Os demais oito ODS exibem apenas explicação geral e nenhum texto pessoal.

Validação em scripts/sdg_diagram.py exige 17 IDs, paridade de quatro idiomas e correspondência exata entre contribuições e highlights aprovados. Build integra textos no bundle da página ODS; fallback estático mostra ODS 6 completo sem JavaScript. site/sdg-cake.js atualiza explicação/contribuição ao selecionar e trocar idioma, limpando o parágrafo quando não se aplica. Preservadas cores reveladas somente no estado final, replay, pausa, redução de movimento e página independente. site/styles.css alinha painel mais alto; nenhum mapa/importador alterado.

145 testes Python aprovados. Testes de navegador verificam ausência de controles removidos, nove contribuições em quatro línguas e explicação sem atribuição pessoal em objetivo não confirmado, além da navegação existente. Apenas prévia local; nenhuma publicação.
