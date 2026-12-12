# Contexto do projeto

## Atualização coordenada — 16 de novembro de 2026

O titular definiu preferência por coleta assistida diretamente das fontes a cada pedido de atualização, sem exportação manual Scopus como rotina. Preparados `scripts/update_sources.py` (entrada única e relatório privado) e `scripts/scopus_client.py` (coleta oficial de perfil, documentos paginados e citações anuais). O fluxo preserva revisão editorial, catálogos aprovados e publicação separada.

A execução real localizou a exportação privada do Lattes e preparou artigos, orientações e funções editoriais sem gravar catálogos. O conector Scopus passou em testes sintéticos, mas não foi validado com acesso real: faltam credenciais API no ambiente. Não houve nova coleta Scopus nem mudança nos números exibidos. Consulte [UPDATE_WORKFLOW.md](UPDATE_WORKFLOW.md) para configuração inicial, inventário de fontes e limites.


## Scopus — 16 de novembro de 2026

Incluído snapshot datado de indicadores no bloco Publicações, nos quatro idiomas. Perfil confirmado por Scopus ID 57195100508, nome, UnB e ORCID. Última observação acessível em 15/11/2026: 87 documentos, 1.243 citações, 572 documentos citantes, H=22. Nova consulta em 16/11 exigiu login; o titular confirmou acesso institucional. A data anterior foi mantida, sem alegação de atualização em tempo real.

Fonte agregada em `content/scopus.json`, validação no build e componente `site/scopus-metrics.js`. Estrutura de gráficos e tabelas acessíveis preparada, mas séries anuais continuam ausentes e não são estimadas. Aguarda exportação institucional ou acesso API autorizado. Não foram alterados os 50 artigos do catálogo nem os indicadores do CV. Consulte [SCOPUS_METRICS.md](SCOPUS_METRICS.md) para fonte, cobertura, limitações e próximos insumos.


## CV ativo no idioma do visitante — 15 de novembro de 2026

O titular aprovou os cinco artigos discutidos (incluindo a revisão 4E em RSER) e autorizou o link do CV no site local. `content/cv.json` passou para aprovado com referências DOI. O botão da seção Sobre segue EN/PT/FR/ZH e a preferência restaurada ao recarregar. Os documentos imprimíveis são gerados no mesmo build do site; o visitante usa Imprimir/Salvar como PDF. Títulos originais e ano editorial de 2022 preservados; citações do CV usam primeiro autor e et al., sem alterar o catálogo.

A auditoria abriu os quatro documentos pelo endereço correspondente ao seletor, conferiu idioma HTML, cinco artigos e estilo de impressão. Os 50 testes Python e a auditoria completa do site passaram. Isso autoriza a prévia local, não a publicação no GitHub Pages. A paginação final do PDF continua sujeita à revisão de impressão.


## Arquitetura do CV resumido — 15 de novembro de 2026

Preparada a geração conjunta do CV e do site a partir dos catálogos aprovados. `content/cv.json` mantém apenas estado editorial e seleção de referências, atualmente rascunho sem artigos selecionados. `scripts/cv_document.py` projeta campos públicos permitidos, calcula indicadores, resolve referências bibliográficas e gera documentos de impressão EN/PT/FR/ZH. `scripts/preview_cv.py` produz a revisão fora do repositório; o build só gera `dist/cv/` e inclui o link na seção Sobre quando o CV estiver explicitamente aprovado e tiver seleção válida.

O fluxo é XML privado → simulação/comparação → aprovação → catálogos revisados → build conjunto. Importadores permanecem inalterados; simulação não modifica o CV. Novos artigos alteram o total sem substituir a seleção. Metadados corrigidos são reutilizados, e referências ausentes ou ambíguas exigem revisão. A exportação PDF usa a impressão do navegador sobre HTML estático A4; não há novo serviço ou dependência de build. Conteúdo, seleção de até cinco artigos e paginação final aguardam revisão. Consulte [SHORT_CV.md](SHORT_CV.md) para fontes, comandos, limites e critérios.


## Francês e chinês simplificado — 15 de novembro de 2026

O titular autorizou francês e chinês simplificado como idiomas adicionais. O site agora oferece EN / PT / FR / 中文 com bandeiras SVG decorativas e nomes acessíveis. Inglês permanece padrão; a preferência local inclui os quatro idiomas. `siteLanguage()` centraliza a seleção e o HTML utiliza en, pt-BR, fr e zh-Hans.

Foram traduzidas 288 entradas da interface por idioma, quatro projetos, áreas e 14 resumos temáticos de orientações em andamento, programas de pós-graduação e descrições/papéis das quatro cooperações. Títulos originais de artigos, teses e dissertações, nomes de pessoas, DOIs e URLs foram preservados. Nomes próprios institucionais podem permanecer em sua forma original. Não houve alteração no importador ou nos registros bibliográficos.

Os renderizadores de mapas, projetos, orientações e atividades editoriais usam o idioma central. A validação do build verifica paridade de chaves e marcadores de interpolação nos quatro idiomas. Os esquemas permitem os campos traduzidos sem liberar dados privados adicionais. O cabeçalho usa menu recolhido até 1450 pixels e duas linhas em telas pequenas; o chinês utiliza fontes CJK do sistema.

Validação: 39 testes Python aprovados, build e sintaxe JavaScript; auditoria Chrome com interface e conteúdos dinâmicos FR/ZH, preferência persistida, preservação dos títulos, filtros, mapas, rede interativa, teclado, toque e larguras de 320 a 1920 pixels nos quatro idiomas. Prévia permanece local. Traduções elaboradas nesta etapa ainda devem receber conferência editorial do titular e, especialmente para o chinês, revisão por pessoa fluente antes da publicação. Esta atualização amplia a decisão bilíngue original, mantida no histórico abaixo.


## Revisão dos temas da rede — 15 de novembro de 2026

Aprovada pelo titular a revisão dos cinco temas centrais: Bioenergia; Conversão termoquímica; Modelagem e otimização; Hidrogênio e biocombustíveis; Avaliação energética e ambiental. Os quatro primeiros exibem cinco conceitos secundários cada. O último exibe seis: análise exergética e 4E, ACV, contabilidade de carbono, pegada de carbono, quantificação de emissões e créditos de carbono/CBIOs. Rótulos com paridade EN/PT em `content/translations.json`.

A proposta foi baseada nos títulos dos 50 registros do catálogo e em PDFs correspondentes a 34 artigos da pasta privada Publicacoes, com palavras-chave extraídas de 31 deles. A cobertura não foi exaustiva; referências de terceiros e pareceres foram excluídos. Carbono e CBIOs foram acrescentados por orientação explícita do titular, sem atribuir esses temas a artigos específicos. A rede continua conceitual; não oferece calculadora, geração ou certificação de créditos. Nenhum PDF ou arquivo privado foi incorporado ao repositório.


## Movimento e arraste da rede — 15 de novembro de 2026

A rede ganhou deslocamento suave com molas ancoradas, repulsão entre temas e conexões que acompanham os pontos. O arraste por Pointer Events fica restrito aos botões dos temas; o restante da página mantém a rolagem. Ao soltar, o tema permanece selecionado; outros nós se acomodam. As setas movem o tema em foco, e Escape ou Visão geral restauram as posições. O botão Pausar/Retomar permite interromper a animação. A preferência `prefers-reduced-motion` desativa o movimento automático, mantendo a exploração e o arraste manual. A animação também para fora da área visível, em aba oculta e no diagrama original. As palavras-chave acompanham o deslocamento, com limites na área do gráfico.

Testes de navegador ampliados: flutuação real, pausa, mudança dinâmica da preferência de movimento, arraste por mouse e toque, rastreamento das arestas, movimento por setas e restauração após o arraste. Os controles da rede tratam a ativação por toque sem depender de um clique de compatibilidade após a captura do ponteiro. Catálogos e relações acadêmicas permanecem inalterados; não houve publicação.

## Protótipo de rede de pesquisa — 15 de novembro de 2026

A apresentação inicial inclui uma rede conceitual explorável de cinco temas: bioenergia, conversão termoquímica, hidrogênio, modelagem numérica e avaliação ambiental. `site/research-network.js` controla seleção, prévia por mouse e foco, palavras-chave, Escape, redefinição e comparação com o diagrama original preservado no HTML. Os textos e palavras-chave bilíngues ficam em `content/translations.json` (prefixo `graph`). A geometria é estável e usa SVG e botões HTML, sem biblioteca ou serviço externo. O movimento respeita a preferência por redução de animações.

As arestas são relações temáticas conceituais do protótipo; não comprovam associações entre publicações, projetos ou orientações. Nenhum catálogo foi alterado. O controle “Original diagram / Diagrama original” permite comparar as versões; sem JavaScript, o diagrama original permanece disponível. A adoção definitiva depende da avaliação visual do titular.

Validação: 37 testes Python, build e sintaxe JavaScript; auditoria Chrome com seleção, teclado, Escape, EN/PT, toque, alternância de diagrama e responsividade entre 320 e 1920 pixels, além dos filtros e mapas existentes.


## Navegação e consulta V2.7 — 15 de novembro de 2026

O menu agora reúne Orientações e Atuação Editorial em “Academic Activities / Atuação Acadêmica”. O grupo é expansível por teclado e toque, fecha com Escape e direciona o foco para a seção escolhida. Em telas de até 1100 pixels, a navegação usa o menu móvel. A consulta bibliográfica combina texto (título, autor, periódico ou DOI), ano e categoria, mantendo as seleções ao alternar EN/PT.

As áreas das orientações continuam sem associações individuais aprovadas. O filtro fica desativado nesse estado e a interface explica o critério. O ano filtra os trabalhos concluídos. Os catálogos acadêmicos permanecem com 50 artigos, 27 orientações, quatro projetos, quatro vínculos e sete registros editoriais e de revisão. Consulte a [auditoria V2.7](REVISAO_NAVEGACAO_V27.md) para os testes e os limites da conferência.

## Orientações em andamento aprovadas em 15 de novembro de 2026

O titular confirmou os 14 registros em andamento e os resumos temáticos bilíngues apresentados para revisão. O catálogo passou a reunir 27 orientações de pós-graduação, com 13 concluídas e 14 em andamento (cinco mestrados e nove doutorados). Ricardo Barbosa Scalabrini consta como coorientação. Os demais registros em andamento são orientações. Foram usados os resumos aprovados em lugar dos títulos provisórios. Datas e associações a áreas, projetos e publicações continuam sem preenchimento nesses registros, pois não fizeram parte da aprovação.

## Orientações aprovadas em 15 de novembro de 2026

O catálogo local reúne 13 orientações concluídas, sendo 12 mestrados e um doutorado. Os oito casos antes pendentes foram confirmados pelo titular. Há 12 links permanentes da UnB. O mestrado de Genilson Maia Corrêa, coorientado na UFLA, permanece sem link. Foram adotados os títulos das fichas institucionais da UnB e preservado o nome Isabella de Andrade Sá. Paloma é apresentada como Paloma Fachinelli de Oliveira. Valtrudes Pereira Franco está classificado como doutorado por confirmação do titular. A aprovação abrange os trabalhos concluídos.

## Estado bibliográfico em 14 de novembro de 2026

O catálogo local contém 50 artigos, após a incorporação aprovada de 45 novos registros. Os cinco artigos anteriores mantêm seus metadados e categorias. O DOI 10.1016/j.energy.2021.122208 conserva o ano bibliográfico 2022. O artigo de 2017 sem DOI foi incluído. Dois registros de 2027 continuam reservados no relatório de conferência. As categorias dos novos registros são as sugestões temáticas do importador e podem receber revisão editorial. O site permanece em desenvolvimento local.

## Identidade acadêmica

Edgar A. Silveira (Edgar Amaral Silveira) é professor da Universidade de Brasília (UnB), vinculado ao Departamento de Engenharia Mecânica, ao Programa de Pós-Graduação em Ciências Mecânicas (PCMEC) e ao Laboratório de Energia e Ambiente (LEA). Suas áreas de pesquisa incluem bioenergia, conversão termoquímica, hidrogênio, modelagem numérica, transferência de calor, análise exergética e avaliação ambiental.

## Decisões aprovadas

- Site acadêmico profissional e bilíngue, com inglês como padrão e português do Brasil como alternativa.
- Identidade visual V2 preservada na V2.1. O site reúne apresentação, trajetória acadêmica, pesquisa, publicações, projetos, rede institucional, cooperação e internacionalização, e contato.
- Mapas interativos do Brasil e do mundo para explorar instituições, pessoas e tipos de vínculo.
- Atualização de publicações com exportações locais do Currículo Lattes, separando metadados públicos de arquivos originais e dados privados.
- Conteúdo acadêmico separado da apresentação, controle de versões pelo Git e hospedagem gratuita prevista no GitHub Pages.

## Arquitetura da V2.1

| Componente | Responsabilidade |
| --- | --- |
| `content/profile.json` | Nomes, e-mail institucional, links e URL-base usada pelo build. |
| `content/translations.json` | Textos gerais EN/PT, ligados ao HTML por `data-i18n`. |
| `content/publications.json` | Catálogo bibliográfico, categorias e DOIs. |
| `content/projects.json` | Temas e projetos com campos bilíngues, status e indicação de divulgação. |
| `content/collaborations.json` | Vínculos, instituições, pessoas, coordenadas, idiomas, escopo e status. |
| `site/index.html`, `site/styles.css`, `site/assets/` | Estrutura da página, identidade V2, responsividade, mapas SVG incorporados, favicon e capa social. A página solicita fontes ao Google Fonts. |
| `site/app.js` | Idioma, preferência em `localStorage`, menu móvel, estado dos filtros, título e descrição da página. |
| `site/site-data.js`, `site/project-cards.js` | Renderização dos mapas, publicações e cartões bilíngues de projetos. |
| `scripts/build.py` | Valida os JSONs. Copia `site/` para a saída, gera os dados JS, preenche marcadores do HTML e cria `robots.txt`, `sitemap.xml` e `.nojekyll`. |
| `scripts/import_lattes.py` | Extrai metadados de artigos publicados de um XML ou ZIP com exatamente um XML, com opção de prévia. |
| `tests/test_pipeline.py` | Sete testes de integridade, privacidade básica, estrutura, tradução e importação sintética. |
| `.github/workflows/pages.yml`, `.gitignore` | Pipeline de testes, build e deploy, e exclusões locais para saídas geradas e formatos comuns de arquivos privados. |
| `dist/` | Artefato gerado que pode ser servido como site estático. |

## Operação

O build usa a biblioteca padrão do Python. O navegador carrega os dados gerados em `dist/data/` e os scripts do site. Inglês é o padrão quando não há preferência salva. O mapa mundial destaca e permite selecionar países com vínculos públicos. O mapa brasileiro agrupa as instituições por cidade e o marcador leva ao primeiro cartão do grupo na lista do Brasil. Os controles de país e cidade têm handlers de clique, Enter e Espaço. O build inclui apenas colaborações e projetos marcados para divulgação. O catálogo de publicações é enviado integralmente ao navegador.

Para preparar uma atualização bibliográfica, execute `python scripts/import_lattes.py "CAMINHO_PRIVADO" --dry-run`. O importador lê apenas artigos publicados e usa DOI normalizado ou, na ausência de DOI, título normalizado. Na operação padrão, mantém registros antigos sem correspondência. Nos itens correspondentes, copia um conjunto fixo de campos editoriais. Execute a importação com escrita somente no escopo autorizado e revise o JSON resultante antes de versionar.

O fluxo local usa `python -B -m unittest discover -s tests -v` e `python -B scripts/build.py --check`. Em uma tarefa que autorize a regeneração de `dist/`, execute `python scripts/build.py` e sirva a saída com `python -m http.server 8000 --directory dist`.

O workflow executa testes e build com Python 3.12 em Ubuntu. Pull requests para `main` passam pela validação. Pushes e execuções manuais em `main` podem publicar o artefato no ambiente `github-pages`. A configuração planejada usa o repositório `EdUnB/edunb.github.io`, o endereço `https://edunb.github.io/` e GitHub Actions como origem do Pages. A URL no perfil é uma configuração, sem comprovação de publicação.

## Auditoria local de 8 de novembro de 2026

- A pasta aberta contém a V2.1 e uma cópia do build, sem repositório Git detectado. A configuração remota e o estado de publicação ficaram sem verificação.
- O conteúdo tem cinco publicações selecionadas, quatro temas de pesquisa e quatro vínculos sinalizados para divulgação. Há dois vínculos em Brasília e dois na França. Os registros de pesquisadores estão no vínculo acadêmico histórico com a Université de Lorraine. Os vínculos e perfis requerem revisão do titular para o lançamento.
- Os sete testes passaram com Python 3.14 após redirecionar `TMPDIR` para uma pasta temporária gravável. A primeira execução esbarrou na permissão do diretório temporário padrão. A validação sem escrita e a sintaxe dos JavaScripts passaram. O build isolado reproduziu os 15 arquivos de `dist/`, com diferenças apenas nas quebras de linha de oito arquivos.
- As 111 chaves EN/PT coincidem. Todas as 95 chaves distintas usadas pelo HTML têm entradas em ambos os idiomas. Há 16 chaves sem uso no HTML. Permanecem em inglês rótulos acessíveis de navegação e mapas, rótulos de categorias bibliográficas e outros textos fixos. Os países do catálogo estão no SVG, e nomes traduzidos no painel estão cadastrados apenas para Brasil, França e Portugal.
- O importador aceitou um ZIP sintético com um XML e rejeitou um ZIP com dois. O catálogo local permaneceu intacto. Um XML sintético com DTD foi rejeitado em UTF-8 e aceito em UTF-16, pois a checagem procura tokens ASCII no arquivo bruto. O XML real do Lattes e a importação com escrita ficaram fora da verificação.
- A deduplicação usa chaves distintas para registros com e sem DOI. Um artigo anterior sem DOI pode ser mantido em duplicidade ao receber um DOI em outra importação. O filtro aceita categorias específicas no HTML, mas `other`, categoria de fallback do importador, só aparece em “Todos”. O importador preserva `title_override` e `journal_override` quando presentes, mas a página exibe `title` e `journal`.
- O cartão de um vínculo histórico usa o rótulo de vínculo acadêmico antes de avaliar o escopo. Assim, parcerias institucionais históricas recebem o rótulo de vínculo acadêmico no cartão, embora a descrição identifique o projeto do LEA. Os links de perfis individuais do LEA e PCMEC no contato são fixos no build, enquanto as URLs institucionais vêm do JSON do perfil.
- A revisão da interface foi feita no código e no artefato gerado. Navegação em browser, teclado, responsividade, leitores de tela e resolução de links externos ainda precisam de homologação.

## Próximas etapas sujeitas à aprovação

1. Corrigir a rejeição de DTD e entidades independentemente da codificação e conferir deduplicação e preservação de correções com casos de regressão sintéticos.
2. Homologar a interface em EN/PT, teclado e celular. Priorizar os rótulos acessíveis e a distinção dos vínculos históricos no mapa, preservando a identidade V2.
3. Revisar credenciais, links e DOIs, catálogo, nomes e autorização dos vínculos antes do lançamento.
4. Definir com o titular como conectar esta pasta ao Git e validar o workflow remoto. Configurar o Pages e executar o primeiro deploy após aprovação específica.

## Documentação existente

- [README](../README.md) e [histórico de versões](../CHANGELOG.md)
- [Decisões técnicas](DECISOES_TECNICAS.md)
- [Fluxo de atualização](FLUXO_ATUALIZACAO.md)
- [Guia Windows](GUIA_WINDOWS.md)
- [Instruções do Projeto ChatGPT](INSTRUCOES_PROJETO_CHATGPT.md)

## Registro técnico da V2.3 — Cooperações e revisão bilíngue

Os achados da auditoria V2.1 acima registram o estado daquela versão. Na V2.3, o build valida escopo, situação, divulgação, coordenadas e metadados. O navegador usa os registros públicos para sincronizar o mapa-múndi, os marcadores do Brasil e os seletores de país e cidade. Cada cartão expansível agrupa os vínculos da mesma instituição na cidade selecionada. O seletor de cidades do mapa-múndi oferece acesso a cidades de outros países. Países e marcadores têm suporte a Enter e Espaço, e os seletores e cartões usam controles HTML nativos.

| Escopo | Situações aceitas | Regra editorial |
| --- | --- | --- |
| `personal` | `active`, `completed` | Cooperação científica pessoal confirmada. |
| `institutional` | `active`, `completed`, `historical`, `documented` | Parceria institucional. Informe `institutional_owner` como `LEA` ou `UnB`. |
| `academic` | `active`, `completed`, `historical`, `documented` | Formação acadêmica ou mobilidade. |
| `research` | `documented` | Interação documentada cujo escopo pessoal ou situação atual não foi confirmado. |
| `negotiation` | `pending` | Exige `public: false`. Após aprovação e confirmação, classifique o vínculo antes de marcá-lo para divulgação. Mantenha negociações e dados privados fora do repositório público. |

Cada registro mantém ID, país ISO-3, cidade, coordenadas, nome da instituição, descrição EN/PT e lista `people` (vazia quando não há pessoas confirmadas). A lista aceita nome, `role_en`, `role_pt` e URL HTTPS opcional. Os campos opcionais incluem `topic` com `en` e `pt`, `period` com ano inicial `start` e/ou final `end`, `publications` com `title` e `url`, `website` e `links` com `label` bilíngue e `url`. Use o título original das publicações.

O LPF permanece como interação de pesquisa documentada. Embrapa e CIRAD continuam como parcerias institucionais históricas. Seus campos estruturados de titularidade (LEA) e período (2019–2023) reproduzem as descrições existentes do projeto PODA. A Université de Lorraine permanece como vínculo histórico de formação, com os mesmos pesquisadores e papéis. Nenhum pesquisador ou vínculo foi acrescentado.

Os rótulos estáticos ficam em `content/translations.json` e são associados a `data-i18n` ou `data-i18n-aria-label`. Os textos dinâmicos dos filtros, mapas e detalhes usam as mesmas traduções. A troca de idioma mantém a seleção atual de país e cidade, os cartões abertos e o filtro bibliográfico. O idioma inicial continua sendo inglês.

Validação local da V2.3 em 8 de novembro de 2026. Os 23 testes automatizados, o build e a verificação de sintaxe JavaScript passaram. No Chrome, foram conferidos o percurso por teclado e a troca de idioma a 1440 × 900, e o percurso por toque, o menu e a largura da página a 390 × 844 em emulação móvel. A validação com leitor de tela e aparelho físico permanece pendente.

## Registro técnico da V2.4 — Orientações acadêmicas

A seção `#supervision` apresenta orientações concluídas, orientações em andamento, linhas de pesquisa e atividades complementares de graduação. Os indicadores e filtros de nível, situação, ano e área são calculados a partir dos itens aprovados de pós-graduação. Iniciação científica e TCC aparecem em uma lista separada. As linhas de pesquisa descrevem áreas de atuação.

`scripts/import_supervisions.py` reaproveita o leitor protegido de XML/ZIP do importador bibliográfico. Por padrão, imprime apenas contagens. O comando abaixo gera um novo JSON privado e permite comparar com uma revisão anterior sem sobrescrevê-la.

```powershell
python -B scripts/import_supervisions.py "CAMINHO_PRIVADO_EXPORTACAO.xml" --review-output "CAMINHO_PRIVADO_NOVA_REVISAO.json"
python -B scripts/import_supervisions.py "CAMINHO_PRIVADO_NOVA_EXPORTACAO.xml" --previous "CAMINHO_PRIVADO_REVISAO_ANTERIOR.json" --review-output "CAMINHO_PRIVADO_NOVA_REVISAO.json"
```

A revisão separa `source` (campos extraídos) e `editorial` (correções manuais). O cruzamento usa estudante, nível, instituição e programa, com título, situação e ano para distinguir registros. Uma defesa provável requer correspondência única e ano de conclusão igual ou posterior ao ano em andamento. Mudanças voltam a `pending`. Casos ambíguos e registros ausentes da exportação são preservados na revisão privada. Identificadores Lattes, dados de bolsas e anotações internas são excluídos da extração.

Após aprovação, transfira manualmente os campos públicos revisados para `content/supervisions.json`, com ID estável e `approved: true`. Use `title` original e ano de defesa para concluídas, e `topic` com apenas `en` e `pt` para registros em andamento. Use `areas` para IDs das linhas de pesquisa, `publications` para DOIs do catálogo e `projects` para IDs de projetos públicos. Essas referências são opcionais e exigem confirmação. Links de repositório de trabalhos concluídos exigem `repository_verified: true` e HTTPS. O campo `role` distingue orientação e coorientação e é obrigatório para pós-graduação.

A primeira extração real identificou 12 mestrados e um doutorado concluídos, cinco mestrados e nove doutorados em andamento, 12 iniciações científicas concluídas, 18 TCCs concluídos e dois em andamento. Todos os 59 registros ficaram pendentes de revisão editorial. Três registros de iniciação científica não informam programa. O tipo de orientação não foi indicado para os 32 registros complementares. A exportação não forneceu links de repositório para teses e dissertações concluídas. O catálogo público inicial contém apenas as cinco áreas de pesquisa.

A validação local executou 30 testes e conferiu no Chrome a prévia pública e uma amostra sintética em inglês e português. Os filtros foram acionados por teclado a 1440 × 900, a largura foi conferida a 1024 px e o menu por toque foi testado em emulação de 390 × 844.

## Registro técnico da V2.5 — Atuação editorial e repositório institucional

`scripts/compare_lattes.py ANTIGO NOVO` reutiliza a extração segura de XML/ZIP, o pareamento bibliográfico e a revisão de orientações. A saída padrão mostra contagens e equivalência das seções. `--review-output` guarda detalhes fora do repositório. Use `--manual` com uma lista privada de registros identificados por periódico e papel, com as correções em `editorial`, para sobrepor a referência manual padrão de `content/editorial.json` na revisão. Alterações de período, ausências e mudanças de DOI ficam disponíveis para conferência. O comparador não escreve nos catálogos públicos.

`scripts/find_unb_supervisions.py EXPORTACAO --cache DIRETORIO_PRIVADO` descobre candidatos no índice de orientador da UnB. Consulte `--handle 10482/NUMERO` para acrescentar coorientações ou itens conhecidos que não estejam no índice. A consulta usa OAI-PMH com metadados DIM, com leitura da ficha completa quando faltarem campos estruturados. A busca externa envia somente a consulta pelo orientador e os handles. A comparação com estudante e título ocorre localmente. O cache dura sete dias, com intervalo mínimo de um segundo entre pedidos. Use `--refresh` para atualizar e `--offline` para exigir dados em cache. Repita após defesas, novas exportações e em revisões de itens ainda não encontrados. Uma execução incompleta não deve ser tratada como ausência.

Para transferir links confirmados e aprovados, use a página permanente em `repository_url` e marque `repository_verified: true` no registro aprovado de `content/supervisions.json`. A interface distingue tese e dissertação em EN/PT. `content/editorial.json` aceita somente registros aprovados, agrupados em funções, revisão e contribuições. O campo opcional `logo` referencia imagem autorizada em `site/assets/`.

O menu principal permanece como na V2.4. O acesso à nova seção aparece na área institucional. Como proposta para uma etapa futura, um único grupo “Academic Activities / Atuação Acadêmica” poderia reunir Orientações e Atuação Editorial em uma lista acessível por teclado e toque. A alteração do menu depende de aprovação.

Consulte o [relatório da conferência V2.5](CONFERENCIA_ACADEMICA_V25.md) para os resultados da comparação e da consulta à UnB.


## Mapa individual da França — 16/11/2026

A seção de cooperações mantém mundo e Brasil e acrescenta França metropolitana e La Réunion em quadro separado, com escala e posição próprias. Geometria Natural Earth 1:10m, domínio público (https://www.naturalearthdata.com/about/terms-of-use/), recortada e simplificada em `site/assets/france-map.svg`. As projeções do SVG também posicionam os marcadores. O build incorpora o SVG e valida suas traduções. O campo opcional `territory` aceita MET/REU somente para FRA; registros antigos são classificados pelas coordenadas. Não foram alterados os vínculos públicos. Seleção territorial, cidades e instituições funciona por teclado e toque em EN/PT/FR/ZH. La Réunion permanece sem registros até confirmação.

Levantamento BRAFITEC e coautorias foi guardado fora do repositório para revisão. Participação institucional e afiliação em artigo não comprovam colaboração pessoal ativa. Foram aprovados 75 testes Python, build e auditoria Chrome de 320 a 1920 px. Não houve publicação.


## Coautorias selecionadas no mapa — 16/11/2026

Após aprovação da lista e suas exclusões pelo titular, incorporados 23 registros de coautoria a `content/collaborations.json`, preservando os quatro registros anteriores (27 registros no total). Países: Brasil, França, Portugal, Taiwan e Finlândia. Não incluídos Moçambique, Tailândia, Tunísia, Embrapa Milho e Sorgo, Censipam, Science Inovatech/Florianópolis, Unicamp, USP/Esalq ou UFU. A USP/Escola Politécnica/LaSPE permanece.

Coautorias usam `scope: research` e `status: documented`, com papéis traduzidos, afiliações conforme os artigos e links DOI cujos títulos derivam do catálogo existente. Não são declaradas automaticamente como parcerias institucionais ativas. Instituições com múltiplas unidades são agrupadas quando cidade e nome coincidem; cidades distintas têm entradas próprias. Afiliações múltiplas de uma pessoa são preservadas. O LERMAB aparece em Épinal conforme o artigo; o registro acadêmico histórico de Nancy permanece. BioWooEB/Université de Montpellier é explicitada na descrição da afiliação conjunta ao CIRAD. Não incluídos os nomes ainda sem afiliação conferida (Mounir Chaouch e Jérémy Valette). BRAFITEC e La Réunion aguardam detalhamento aprovado antes de novos registros.

Coordenadas novas representam centros aproximados das cidades, não endereços de campus. Marcadores próximos recebem deslocamento visual com linha até a posição geográfica, para manter a seleção por teclado e toque. No Brasil, com muitas cidades, nomes aparecem ao passar o mouse, focar ou selecionar; os nomes acessíveis e o seletor de cidades permanecem disponíveis.

Validação: 79 testes Python aprovados, `scripts/build.py --check` aprovado e auditoria Chrome EN/PT/FR/ZH com filtros, países, coautores, DOI, teclado, toque e larguras 320–1920 px aprovada. Atualizada somente a prévia local em 127.0.0.1:8000. Sem alteração de publicações, importadores ou publicação remota.


## Simplificação dos pontos e BRAFITEC — 16/11/2026

Por solicitação do titular, retirados números, deslocamentos e linhas conectoras. Pontos pequenos permanecem nas coordenadas aproximadas das cidades; nomes aparecem no hover, foco ou seleção. Verde representa vínculos acadêmicos/científicos; dourado indica cidade com cooperação institucional BRAFITEC. Nancy mantém tanto o vínculo acadêmico anterior quanto Mines Nancy no painel. A identificação textual BRAFITEC e a legenda complementam a cor. Corrigido também o conflito entre seleção territorial e marcadores: somente `.france-territory` recebe o estado do território, preservando seleção e nomes acessíveis das cidades.

Acrescentados três registros institucionais `program: BRAFITEC`, `institutional_owner: UnB`, `status: documented`: ISAT/Nevers, Mines Nancy/Nancy e Arts et Métiers/ENSAM. Os 12 participantes são os identificados na proposta de 2023, com a função de coordenador francês de Antonio Rodriguez de Castro explicitada. Não se presume vigência atual nem coautoria. A autorização do titular abrange inclusão local dos vínculos já identificados; permanece vedada publicação remota sem aprovação.

ENSAM tem `location_pending: true`, coordenadas nulas e cidade interna `campus-pending`, traduzida na interface. Aparece no painel e no seletor como campus a confirmar, sem ponto no mapa. A validação rejeita localização pendente com cidade ou coordenadas inventadas. A proposta cita Bordeaux em um intercâmbio histórico, mas isso não confirma o campus de todos os participantes da equipe de 2023. La Réunion continua sem registro.

Fontes: proposta BRAFITEC 2023 consultada na pasta privada autorizada, sem cópia para o repositório; localização do ISAT confirmada em https://isat.fr/ecole/vie-associative/ e https://www.ube.fr/formation/ma-scolarite/ ; localização de Mines Nancy em https://mines-nancy.univ-lorraine.fr/wp-content/uploads/2022/01/Welcome-Booklet.pdf . Sem dados pessoais de contato, estudantes ou documentos financeiros.

Validação: 82 testes Python e build aprovados; auditoria Chrome nos quatro idiomas, teclado, toque, larguras 320–1920 px, ausência de números/conectores, participantes BRAFITEC e ENSAM sem ponto inventado. Capturas conferidas para Brasil e França. 30 registros no catálogo; prévia local somente.


## Campus ENSAM confirmado e legenda por aba — 16/11/2026

O titular confirmou Bordeaux como campus da colaboração Arts et Métiers/ENSAM. O registro `fr-brafitec-ensam` passou de localização pendente para Bordeaux (coordenadas aproximadas da cidade 44.84, -0.58), com ponto dourado no mapa francês. Pessoas e natureza institucional foram preservadas. A pendência descrita no histórico acima está resolvida para esse registro; a validação de localizações pendentes permanece disponível para casos futuros.

A legenda BRAFITEC aparece somente nas abas individuais Brasil e França. Permanece oculta no mapa mundial, inclusive quando Brasil ou França são selecionados nele. O atributo `hidden` é respeitado explicitamente pelo CSS, e a alternância de idioma mantém o estado. Não foram acrescentadas instituições ou participantes brasileiros nesta alteração. Testes Python (82), validação do build e auditoria de navegador cobrem Bordeaux e a visibilidade da legenda nas três abas e nos quatro idiomas. Sem publicação remota.


## Destaque BRAFITEC no Brasil — 16/11/2026

Por solicitação do titular, incluídos os vínculos institucionais brasileiros documentados na proposta BRAFITEC 2023: UnB/Brasília, UNIFEI/Itajubá e UFBA/Salvador. Coordenadas aproximadas das cidades; sem novos nomes pessoais ou alegação de vigência atual. Registros usam `scope: institutional`, `status: documented`, `program: BRAFITEC` e owner UnB, mantendo coautorias e demais vínculos separados. A UnB compartilha o cartão já existente e apresenta as duas naturezas de vínculo.

O renderizador brasileiro agora aplica o mesmo destaque dourado da França quando a cidade contém registro BRAFITEC. Legenda continua restrita às abas Brasil e França; sem números ou conectores. Catálogo contém 33 registros. Testes: 83 testes Python e validação do build aprovados; auditoria Chrome verifica os três pontos, sua cor efetiva, painel e idiomas. Prévia local somente, sem publicação.


## Zoom navegável do mapa mundial — 16/11/2026

Implementada primeira versão autorizada de zoom somente no mapa mundial: botões +/−, indicação percentual, restauração “Ver mundo inteiro”, barras de rolagem horizontal/vertical quando necessárias, arraste com mouse, caneta ou toque. A área com foco admite setas nativas para rolagem, +/− para zoom e Home para restaurar. Limites de 100% a 800%; visão inicial completa. Selecionar país na lista ou no mapa aproxima e centraliza sua geometria entre 200% e 600%, permitindo visualizar Taiwan. A escala é preservada ao alternar abas e idiomas; controles ocultos no Brasil/França.

Implementação em `site/site-data.js`, HTML/CSS e traduções nos quatro idiomas; sem dependências novas ou alteração de dados acadêmicos. Dimensões do SVG são recalculadas no redimensionamento. Arraste evita clique involuntário em outro país e não interfere na seleção por teclado. Em zoom ampliado, o toque move o mapa sem arrastar a página; na visão completa, a rolagem normal por toque permanece disponível. Testes de navegador cobrem enquadramento de Taiwan, barras nos dois eixos, arraste real por mouse, supressão de clique, limites, restauração, teclado e toque em tela pequena. 83 testes Python e validação do build aprovados; Brasil, França e filtros preservados. Prévia local somente.

A conferência móvel exigiu tratar o arraste por Pointer Events também para toque/caneta e a ativação dos controles por toque sem duplicar cliques. A área interna HTML dimensionada e a observação de seu tamanho garantem centralização após o SVG ser renderizado, inclusive quando o visitante escolhe o país no painel abaixo e retorna ao mapa. A câmera deixa de recentralizar ao iniciar arraste; restaurar limpa o alvo. A auditoria inclui Taiwan visível dentro do quadro móvel, deslocamento por gesto e restauração por toque.


## Diagramas das áreas de pesquisa — 16/11/2026

Substituídas, como experiência visual autorizada, as barras decorativas dos quatro cartões de Research Areas por diagramas SVG: biomassa/conversão/produtos, molécula H₂, malha com linhas de fluxo e ciclo de recursos/energia/emissões. São ilustrações conceituais, sem valores ou alegação de resultados quantitativos. Preservados títulos, descrições, tags, numeração e cores. SVGs inline em `site/index.html`, sem dependências ou imagens externas, ocultos para tecnologia assistiva por repetirem o tema já descrito no cartão. Estilo em `site/styles.css`, escala discreta no hover e respeito a movimento reduzido. Retiradas regras antigas de barras. Sem alteração nos catálogos acadêmicos ou nos mapas. 83 testes Python e build aprovados; auditoria de navegação com capturas desktop/mobile ampliada para conferir os quatro diagramas. Prévia local somente.


### Refinamento dos cartões — 16/11/2026

A pedido do titular, removidos os quatro glifos pequenos antigos do canto dos cartões e sua regra CSS. Mantidos os novos diagramas, numeração, textos e layout. Build validado e prévia local regenerada, sem publicação.


## Orientações com listas recolhíveis — 16/11/2026

Aprovada apresentação inicial de até quatro orientações concluídas e quatro em andamento. Cada grupo tem botão independente para ver todas e mostrar menos, traduzido em EN/PT/FR/ZH, com `aria-expanded` e `aria-controls`. Registros excedentes usam `hidden` (com CSS explícito) para não aparecer visualmente ou na navegação assistiva. As contagens e resultados continuam considerando todos os registros aprovados. Botão desaparece quando o filtro retorna até quatro itens; filtros recolhem ambos os grupos, e troca de idioma preserva a expansão. Ordenação anterior mantida; atividades complementares não foram alteradas. Dados acadêmicos preservados.

Implementação em `site/supervisions.js`, HTML/CSS e traduções. Auditoria Chrome ampliada para quatro iniciais, expansão/recolhimento por teclado, grupos independentes, idioma e filtros. 83 testes Python e validação do build aprovados. Prévia local somente.


## Selos por nível e situação das orientações — 16/11/2026

Experiência visual autorizada pelo titular: mestrado em verde-petróleo e doutorado em azul. Concluídas usam fundo suave preenchido; em andamento usam fundo branco e contorno. Texto completo de nível e situação permanece no selo, traduzido nos quatro idiomas, para identificação independente da cor. `site/supervisions.js` informa nível e situação no cartão por atributos de dados; CSS restrito aos cartões de pós-graduação, sem alterar selos editoriais ou atividades complementares. Contagens, filtros, expansão/recolhimento e catálogos acadêmicos preservados.

Auditoria Chrome ampliada para as quatro combinações nos quatro idiomas, verificando texto, cor, preenchimento e borda. 83 testes Python e build aprovados; prévia local regenerada, sem publicação.


## Graduação: IC e TCC — desenvolvimento e conferência de 16/11/2026

Implementado bloco independente `#undergraduate` dentro da seção de orientações, com listas separadas de iniciação científica e TCC, contagens de concluídos, filtros próprios por atividade/situação/ano e até quatro cartões iniciais por lista. Botões de expansão/recolhimento independentes; filtros de pós-graduação não interferem na graduação. Interface EN/PT/FR/ZH e navegação por teclado/toque. Títulos originais preservados; curso e papel não informados aparecem explicitamente como ausentes, sem inferência.

Reexecutado `scripts/import_supervisions.py` na exportação privada, com a revisão anterior como referência: 59 registros inalterados, dos quais 12 ICs concluídas, 18 TCCs concluídos e dois TCCs em andamento. Os 32 registros complementares não distinguem orientação/coorientação; três ICs de 2020 não informam curso. Dois estudantes distintos têm TCC com mesmo título em 2024; outro caso repete título em IC/2020 e TCC/2021. Não foram eliminados registros nem inferidos vínculos com publicações, projetos ou áreas. Não foram adicionados links de repositório não verificados.

Os 30 concluídos estão em relatório e catálogo candidato fora do repositório, aguardando aprovação explícita. `content/supervisions.json` permanece com as 27 orientações de pós-graduação aprovadas. A prévia editorial separada em 127.0.0.1:8002 serve exclusivamente um artefato de revisão com os candidatos concluídos marcados `approved: false`; não contém XML ou os dois trabalhos em andamento. O site principal em 127.0.0.1:8000 mantém somente o catálogo aprovado. O bundle de revisão não deve ser copiado para o artefato publicável. Após aprovação, incorporar somente os candidatos autorizados ao catálogo e gerar o build normal. A interface está preparada para orientações em andamento somente quando aprovadas e com resumos públicos traduzidos.

Validação: 85 testes Python, incluindo preservação de estudantes/níveis com títulos iguais e bloqueio de candidatos não aprovados no catálogo público. Auditoria Chrome ampliada para graduação, filtros independentes, contagens, quatro itens, expansão, dados ausentes, títulos originais, quatro idiomas e toque em tela pequena. Na auditoria foi corrigida a restauração do mapa mundial para ancorar a origem após recálculo assíncrono de layout, sem mudar a navegação aprovada. Nenhuma publicação remota.


### Incorporação da graduação à versão principal local — 16/11/2026

O titular reiterou que os registros deveriam estar incluídos no site principal, após receber a prévia e o relatório dos 30 concluídos. Incorporados os 12 registros de IC e 18 de TCC a `content/supervisions.json`, marcados como aprovados para inclusão local. Catálogo com 57 orientações: 27 de pós-graduação preservadas e 30 de graduação concluídas. Ausências de curso e papel continuam sinalizadas; os dois TCCs em andamento permanecem reservados fora do catálogo. A pendência de incorporação descrita acima está resolvida; a prévia editorial 8002 é histórica e o endereço de avaliação passa a ser 127.0.0.1:8000/#undergraduate. Build normal regenerado, com 85 testes Python e validação aprovados; sem publicação no GitHub.


### Terminologia da graduação — 16/11/2026

Corrigida a apresentação: Undergraduate Supervision / Orientações de Graduação nomeia a seção; Scientific Initiation (IC) / Iniciação Científica e Final-Year Project / Projeto Final de Graduação (TCC) são as duas categorias. Ajustados títulos, selos, filtros, indicadores e botões por meio das traduções compartilhadas, sem reclassificar registros (12 ICs e 18 projetos finais). FR/ZH mantêm a mesma hierarquia.

O titular definiu o rótulo inglês exato da categoria: **Final-Year Project (Undergraduate)**, compartilhado por título, selo e filtro.


### Papel nas orientações de graduação confirmado — 16/11/2026

O titular confirmou que atuou como orientador principal em todas as 30 orientações de graduação incluídas (12 ICs e 18 projetos finais). Atualizado `role: supervisor` nesses registros. Trata-se de confirmação editorial do titular, que prevalece sobre a ausência do campo no XML; preservar essa correção em futuras revisões do Lattes. Pós-graduação e dois TCCs em andamento reservados permanecem inalterados.


## Publicações com lista compacta — 16/11/2026

A pedido do titular, a lista de artigos mostra inicialmente até quatro resultados e oferece “Ver todas as publicações” / “Mostrar menos”, com total de correspondências no botão, nos quatro idiomas. Botão usa `aria-expanded` e `aria-controls`; resultados excedentes ficam `hidden` com CSS explícito. Contagem, busca, filtro de ano, categorias e links DOI preservados, sem alterações no catálogo. Busca e filtros recolhem a lista; troca de idioma mantém a expansão. Botão oculto quando existem até quatro correspondências.

Implementação em `site/site-data.js`, `site/index.html`, CSS e traduções. Auditoria Chrome cobre quatro iniciais, expansão/recolhimento por teclado nos quatro idiomas, busca DOI com um resultado, contagens e toque em tela pequena. 85 testes Python e validação do build aprovados; prévia principal local atualizada, sem publicação.


## Ordem de conteúdo — 16/11/2026

A pedido do titular, Projects passou imediatamente após Research Areas e antes de Graduate Supervision. Ordem principal: About → Research Areas → Projects → Graduate Supervision (incluindo graduação) → Publications → Institutional Ecosystem → Collaborations → Editorial → Contact. Link Projects reposicionado no menu após Research, preservando o grupo Academic Activities. Numeração visual de Projects/Publications ajustada para 03/04 nos quatro idiomas; âncoras, conteúdo e funcionalidades preservados. Prévia local, sem publicação.


## Protótipo de apresentação de projetos e temas — 16/11/2026

O titular aprovou experimentar um cartão antes de aplicar aos demais. O catálogo atual contém quatro temas/direções de pesquisa (`research_direction`), não quatro projetos formais com financiamento ou coordenação confirmados. Essa natureza foi preservada. Somente `research-01` (biomassa florestal e urbana) recebe protótipo com diagrama conceitual, três temas e abertura nativa de detalhes (questão científica e foco), mantendo título, descrição e link institucional existente. Não atribuídos papel, instituição parceira, período, financiamento, resultados ou vínculos bibliográficos novos.

Campo opcional `story` em `content/projects.json`: diagrama permitido, pergunta, foco e lista de tópicos traduzidos. Build valida estrutura e conteúdo; diagrama SVG local em `site/assets/project-biomass.svg`. Apresentação em `site/project-cards.js`; os outros três cartões permanecem com o formato anterior. `details/summary` oferece teclado e toque; abertura preservada ao trocar idioma. Diagrama decorativo, sem dados quantitativos, e movimento reduzido respeitado.

85 testes Python e build aprovados; auditoria Chrome ampliada para um único cartão experimental, quatro idiomas, abertura por teclado, preservação de estado e toque. Não houve publicação. Esta etapa valida apresentação; cadastro dos projetos formais e de metadados adicionais depende de fontes e confirmação do titular.


## Organização do repositório GitHub — 24/11/2026

O titular solicitou configurar e organizar o repositório antes de publicar. Conta EdUnB confirmada na sessão autenticada; criado repositório público vazio `EdUnB/edunb.github.io`, com descrição acadêmica, sem README automático, licença, arquivos-fonte ou commits remotos. Pages verificado como desativado por ausência de conteúdo; não foi ativado. A criação/configuração do repositório não constitui publicação do site.

Configurações remotas aplicadas pela interface: Wiki desativada (documentação em docs/); Issues e Projects mantidos; somente squash merge, sem merge commit/rebase; remoção automática de branches integradas, recuperáveis no GitHub; automerge permanece desativado. Actions permite ações locais e oficiais do GitHub, não ações genéricas de Marketplace; contribuidores externos exigem aprovação para executar workflows. Permissões padrão de leitura e criação/aprovação de PRs por Actions desativada, preservadas conforme observado. Sem colaboradores, tokens ou permissões amplas novos.

Git inicializado na pasta existente, branch local main sem commits e origin HTTPS associado ao repositório. `user.useConfigOnly=true` evita identidade de commit inferida; nome público configurado e e-mail de commit ainda não definido. Não se fez stage, commit, push ou merge nesta etapa de configuração inicial.

README atualizado e versão anterior preservada em docs/README_HISTORY_2026-11-24.md. Preparados CONTRIBUTING.md, CODEOWNERS do titular, modelos de PR/Issues, Dependabot mensal para GitHub Actions, .gitattributes com LF e exclusões locais adicionais no .gitignore. Nenhuma licença ampla foi escolhida, dadas as diferenças entre direitos de código, textos, imagem pessoal e logos.

Workflow local atualizado para checkout/setup-python v7 conforme documentação oficial consultada; usa Python 3.12 e ações Pages oficiais. Testes/build continuam em pushes e PRs de main. Upload do artefato Pages e job deploy dependem de `PAGES_DEPLOY_ENABLED == 'true'`, branch main e evento diferente de PR. Variável ausente/false impede publicação; ainda não foi criada no GitHub. Permissões elevadas limitadas ao job deploy. Primeira execução na infraestrutura GitHub permanece pendente.

Próximos passos sujeitos a revisão/aprovação: conferir seleção final e identidade de commit antes do primeiro envio público; validar CI remoto; então configurar proteção de main/checks e topics após a primeira branch existir. Ativar Pages, permitir deploy e publicar exigem nova autorização específica. Não foram alterados catálogos acadêmicos nem interface do site.

Validação final da preparação: 87 testes aprovados; `scripts/build.py --check` aprovado; cinco YAMLs analisados com parser local; simulação Git prevê 74 arquivos (~8,2 MB), sem stage, commit ou push. Inspeção não encontrou XML/ZIP/chaves privadas nos arquivos candidatos nem correspondências aos padrões de tokens GitHub verificados. Retrato sem segmento EXIF/GPS. O manifesto de arquivos/hashes permanece fora do repositório. Esses controles não substituem a aprovação editorial final antes da divulgação dos arquivos-fonte.


### Primeiro envio autorizado — 24/11/2026

O titular autorizou expressamente o envio dos 74 arquivos revisados ao repositório público, mantendo o site fora do ar. O seletor de arquivos do navegador não concluiu a transferência; confirmou-se que o remoto permanecia sem commits. O titular concluiu autenticação oficial do Git Credential Manager, e a conta EdUnB foi confirmada. Configurada identidade local de commit com endereço noreply derivado do identificador público da conta, sem expor e-mail pessoal. O envio usa Git para preservar integralmente as subpastas e não inclui dist/, XML/ZIP ou relatórios privados. A publicação Pages permanece bloqueada.


### Resultado do envio e hospedagem suspensa — 24/11/2026

Primeiro envio concluído no commit `ac86a57982981710be23d3c816517f3fb024c5da`, com 74 arquivos. A execução remota https://github.com/EdUnB/edunb.github.io/actions/runs/45446783226 concluiu validação/build com sucesso e ignorou o job deploy. As declarações anteriores sobre remoto vazio e CI pendente descrevem a fase de preparação.

O GitHub disparou também seu workflow nativo pages-build-deployment para main/(root), apesar de a configuração anterior do repositório vazio mostrar branch None. Esse fluxo publicou temporariamente a raiz antes de poder ser cancelado. Foi executado Unpublish site e a origem de Pages foi alterada para GitHub Actions; HTTP 404 confirmado após a retirada. A trava PAGES_DEPLOY_ENABLED protege somente o workflow próprio, não a publicação nativa por branch. Não há autorização para ativá-la. Antes de novos envios, manter a origem Actions e o deploy bloqueado. Não foram enviados XMLs ou arquivos privados. As propostas Dependabot permanecem sem merge.


### Publicação autorizada — 24/11/2026

O titular autorizou expressamente a publicação após confirmar que não há arquivos integrais de artigos hospedados. Ativada a variável PAGES_DEPLOY_ENABLED=true e iniciado workflow_dispatch em main: https://github.com/EdUnB/edunb.github.io/actions/runs/45449877328. Site acessível em https://edunb.github.io/ com HTTP 200, página acadêmica e alternância EN/PT/FR/ZH verificadas no navegador. Os 87 testes locais e build --check passaram novamente. O deploy serve exclusivamente dist/, não a raiz do repositório. As restrições anteriores de hospedagem suspensa são históricas; novas alterações com deploy continuam exigindo aprovação. O repositório-fonte permanece público, sem XMLs e sem cópias integrais dos artigos.


### Próxima versão — rede temática de orientações concluídas (24/11/2026)

Protótipo local autorizado pelo titular, sem push ou publicação. A seção de orientações ganhou uma rede interativa complementar; listas, filtros e contagens anteriores foram preservados. Exibe 13 trabalhos de pós-graduação concluídos (12 mestrados e um doutorado), com opções separadas para 12 iniciações científicas e 18 projetos finais. Trabalhos em andamento não entram na rede.

`content/supervision_network.json` mantém um vocabulário revisável em quatro idiomas e termos explícitos dos títulos. `scripts/supervision_network.py` deriva IDs, temas e evidências textuais dos registros aprovados/concluídos do catálogo existente. O build valida o vocabulário e gera `dist/data/supervision-network.js`. Nenhum XML bruto é lido, nem o catálogo de orientações é alterado. Novas defesas entram na rede após sua incorporação editorial aprovada ao catálogo e novo build.

Conexões significam apenas afinidade temática entre títulos, não coautoria, colaboração ou relação pessoal. A seleção mostra título original, nível/ano, temas compartilhados, pesquisadores relacionados e link institucional somente quando repository_verified=true e HTTPS. Dos 13 trabalhos de pós-graduação, 12 têm destinos previamente verificados; o trabalho de Genilson permanece sem link inventado. Quatro dos 43 trabalhos não receberam tema pelo vocabulário conservador e permanecem visíveis com indicação de revisão temática. A análise de título é inicial e não substitui a leitura de resumos para refinamento editorial futuro.

Interface em `site/supervision-network.js`, com movimento suave, pausa, redução de movimento do sistema, arraste por mouse/toque, reposicionamento com setas e seleção acessível. Painel e vocabulário EN/PT/FR/ZH preservam títulos acadêmicos originais. Movimento suspenso fora da área visível ou em aba oculta. Interface adaptada para tela pequena, sem dependências externas novas.

A segunda ideia, plataformas/motores como AHP Bioflow, permanece para discussão posterior. Nenhum motor, código privado de calculadora ou infraestrutura de backend foi incorporado nesta etapa. O site público anterior permanece inalterado.

Validação da rede: 91 testes Python e build --check aprovados. A auditoria de navegador inclui seleção/conexões, destino verificado, movimentação por teclado, separação dos níveis e tradução dos detalhes. O arraste por toque cancela somente seu próprio gesto nativo de touchmove para preservar os cliques seguintes; sem modificar os handlers dos demais componentes. Prévia local servida exclusivamente em http://127.0.0.1:8000/#supervision.

Auditoria completa final aprovada: EN/PT/FR/ZH, larguras de 320 a 1920 px, toque (incluindo arraste da nova rede seguido de expansão da lista anterior), teclado, filtros, CVs, mapas e ausência de exceções JavaScript ou falhas de assets locais. Nenhum commit/push/deploy realizado para esta versão.


### Prêmios e Reconhecimentos — prévia local (07/12/2026)

Seção solicitada e atribuições confirmadas pelo titular, com oito registros extraídos do XML antigo somente como metadados públicos. Catálogo independente content/awards.json, renderização site/awards.js, validação no build e bundle gerado data/awards.js. Menu Atividades inclui a seção antes da atuação editorial. Interface EN/PT/FR/ZH, cartões com detalhes nativos acessíveis e ano do Lattes preservado independentemente da edição do prêmio.

Atribuições: Prix Alumni/FLE 2026 individual de Edgar; COST FP1407 2017 com Bo-Jhih Lin, Edgar como coautor durante seu doutorado; ABCM–Springer 2024 com Pedro Paulo de Oliveira Rodrigues; BBC 2025 com Alisson Lara de Carvalho; ABCM Diversidade 2025 e Menção Honrosa ABCM/Springer Nature 2025 (ambos registrados em 2026) com Mayara Gabi Moreira; EUBCE 2026 e SFB X Edição (2026) com Giulia Cruz Lamas. Nos seis últimos, descrito trabalho desenvolvido com estudante; orientação/coorientação não presumida. Títulos dos trabalhos premiados e links oficiais ainda não foram confirmados e não foram inventados. Não foram criadas associações automáticas com dissertações ou artigos.

94 testes Python e build --check aprovados; auditoria de navegador ampliada para quantidade, atribuição individual, quatro idiomas e detalhes por teclado. Preservados catálogos acadêmicos anteriores, importadores e mapas. Sem commit, push ou publicação desta seção; a rede de orientações anterior também continua como alteração local pendente. O CV resumido não foi ampliado com os prêmios nesta etapa.


### Publicação efetivada das premiações — 07/12/2026

Aprovada explicitamente pelo titular e publicada em https://edunb.github.io/#awards. Commit final 78c599214ba0d11916d234a2157d2c0aee6d405d; GitHub Actions concluído com sucesso: https://github.com/EdUnB/edunb.github.io/actions/runs/47832362061. Release isolado com 90 testes (um teste de integração Git ignorado na cópia sem .git; CI remoto aprovado), build e auditoria completa aprovados. HTTP 200, oito registros renderizados e navegação do menu em português conferidos no navegador público. Somente 11 arquivos relativos à seção foram enviados; a rede de orientações e sua documentação continuam locais e não publicadas. As menções anteriores à seção de prêmios como prévia descrevem o estado anterior à autorização. Os catálogos de artigos, orientações e CV foram preservados.


### Ferramentas Científicas — prévia local (11/12/2026)

Seção independente solicitada pelo titular para aplicações externas, com acesso próprio no menu e dois cartões iniciais: BioPot-Gas (https://biopot-gas.onrender.com/) e FeedClass (https://feedclass.onrender.com/). O endereço do BioPot foi confirmado no chat do projeto, consultado com autorização do titular. O nome FeedClass e o estado experimental vêm da documentação atual do projeto ahp-feedstock. Ambos os destinos retornaram HTTP 200 na conferência desta etapa; isso confirma acesso, não validação científica dos modelos.

Catálogo content/tools.json, apresentação site/tools.js e bundle gerado dist/data/tools.js. Cada registro contém identidade/logo, resumo, finalidade/método, limitações, status, URL HTTPS, lista de autores/funções em quatro idiomas, instituições com nomes/URLs e publicações com título original/link verificado. As listas de autoria, instituições e publicações estão vazias porque as associações ainda precisam de confirmação explícita. Não foram inferidas a partir de autoria do site, logos institucionais, conta GitHub ou diretório. Grupos sem dados não aparecem como espaços vazios na interface. Laboratório, universidade e programa podem ser cadastrados na lista institucional, com papéis confirmados.

Logos existentes copiados sem redesenho: interface/marca.png do BioPot e app/static/branding/feedclass-logo.png do FeedClass, para site/assets/tools/. Nenhum código dos motores, planilha, dado de usuário, documento privado ou credencial foi copiado. Os aplicativos abrem em nova aba com rel=noopener noreferrer; não há iframe, cálculo ou envio automático de dados para o Render. Os motores e seus repositórios permanecem separados. O site não promete impedir reprodução dos resultados ou proteger código que um aplicativo externo eventualmente envie ao navegador.

BioPot descrito como aplicação piloto, com resultados de potencial teórico; FeedClass como experimental, preservando os pesos provisórios e a ausência de classificação final validada, enquadramento legal ou fronteira automática de ACV. Não se declarou versão publicada, registro ou DOI sem confirmação.

98 testes Python, build --check e auditoria completa de navegador aprovados (320–1920 px, EN/PT/FR/ZH, teclado, toque e demais seções). Novos testes cobrem links HTTPS sem credenciais, logos confinados à pasta de assets, paridade de idiomas, referências verificadas e exclusão de ferramentas public:false do bundle (sem tornar fontes privadas em repositório público). Sem commit, push ou deploy desta etapa. Site público e CV preservados. A rede de orientações anterior continua apenas local.


### Cabeçalho tipográfico — prévia local (11/12/2026)

A pedido explícito do titular, removido o monograma E.A.S do cabeçalho e substituída a assinatura por Edgar Amaral Silveira, com Professor · Portfólio científico abaixo em português. Subtítulo equivalente nos quatro idiomas; inglês inicial preservado. Tipografia e espaçamento adaptados a telas pequenas sem alterar os demais elementos. Não foi criado logo nem alterado o favicon. 98 testes e build --check aprovados; conferência visual local realizada. Alteração somente local, sem commit/push/deploy.


### PruneLCA — inclusão na prévia local (11/12/2026)

Terceira ferramenta do catálogo, solicitada pelo titular. Nome oficial PruneLCA e destino https://prunelca.onrender.com/ confirmados na documentação e no chat do projeto; acesso HTTP 200. Logo original em site/assets/tools/prunelca.png. Cartão e detalhes em quatro idiomas, reutilizando apresentação, acessibilidade e filtros de publicação do catálogo existente.

A edição pública apresenta inventário de poda urbana e avaliação com fatores fornecidos pelo usuário ou de referência; não inclui a base ecoinvent ou o ambiente local Brightway, nem se apresenta como avaliação completa do destino final, torrefação, combustão dos produtos ou créditos por energia substituída. Sem inferência de autores, instituições ou artigos associados. Nenhum código de cálculo, base licenciada ou documento privado copiado.

98 testes Python e build --check aprovados; auditoria de navegador aprovada em EN/PT/FR/ZH e larguras 320–1920 px, com teclado, toque e ausência de exceções JavaScript. Cartão conferido visualmente na prévia local. Sem commit, push ou deploy; catálogo acadêmico, importadores e mapas preservados.


### Detalhamento das ferramentas — prévia local (11/12/2026)

Após publicação 067984c (workflow 48873681240 aprovado), titular solicitou sete campos explícitos: identidade, aplicação, acesso, fundamentação científica, créditos, vínculos institucionais e informação de uso. Confirmou equipe e LEA/PCMEC/UnB nas três ferramentas: Edgar e Lucas Wanick Galvão Massot (BioPot-Gas), Edgar e Marcela Cardoso Rodrigues (FeedClass), Edgar e Júlia Cruz Lamas (PruneLCA). Nome de Lucas conferido no catálogo aprovado; Júlia no chat do projeto. Função genérica de equipe de desenvolvimento, sem percentuais ou atribuições individuais inferidas. Publicações associadas ainda aguardam confirmação editorial; nenhuma referência inventada. Logo PruneLCA com opacidade CSS 0.8, preservando imagem original. Alterações desta revisão somente locais, sem novo deploy.


Correção editorial confirmada pelo titular: nos créditos do PruneLCA, usar **Giulia Cruz Lamas**. A grafia Júlia mencionada na revisão anterior foi corrigida no catálogo. Sem publicação.


Publicação dos detalhes das ferramentas autorizada pelo titular em 11/12/2026: sete campos, equipes confirmadas (PruneLCA: Giulia Cruz Lamas), vínculos LEA/PCMEC/UnB e 20% de transparência no logo PruneLCA. 98 testes e build aprovados. Fundamentação bibliográfica permanece explicitamente pendente, sem referências inventadas.


### ExergoTor — inclusão e publicação autorizadas (11/12/2026)

Titular solicitou inclusão no site público. Cartão em quatro idiomas, sete campos e acesso https://exergotor.onrender.com/. Logo SVG original da interface, sem copiar motor ou dados. Equipe confirmada no histórico do projeto: Edgar Amaral Silveira, Pedro Paulo de Oliveira Rodrigues e Giulia Cruz Lamas; vínculos LEA/PCMEC/UnB explícitos na interface. Descrito como piloto de pesquisa e ensino, com distinção entre balanços/inventários hospedados, fatores de impacto disponíveis e ambiente Brightway local. Sem percentuais de autoria, documentos internos ou referências bibliográficas não confirmadas.


### Cinco páginas temáticas — prévia local (11/12/2026)

Titular aprovou testar uma divisão em cinco entradas, sem publicação e preservando identidade V2: Início (index.html), Perfil (profile.html), Pesquisa (research.html), Formação (supervision.html) e Ferramentas (tools.html). O build deriva as páginas de site/index.html, mantendo os blocos acadêmicos aprovados e os dados em content/. scripts/page_layout.py organiza a propriedade dos blocos, os links internos, a navegação secundária, o título/canonical e os scripts necessários por página. Não duplica catálogos nem carrega todos os blocos ocultos em cada página.

Início mantém apresentação/rede interativa e quatro acessos temáticos. Perfil reúne Sobre, instituições, prêmios, editorial e contato. Pesquisa reúne áreas, projetos, publicações e cooperações/mapas. Formação contém pós-graduação, graduação e rede de pesquisadores. Ferramentas mantém os sete campos e atalhos derivados do catálogo aprovado. CV e quatro idiomas disponíveis em todas as páginas; seleção de idioma preservada entre elas. Links antigos como /#publications são encaminhados por page-navigation.js; os links atuais já apontam aos arquivos/âncoras corretos. As navegações principal e secundária permanecem disponíveis durante a rolagem; no celular há menu de cinco itens e subentradas horizontais.

Os catálogos científicos, importadores, cálculos, mapas e aplicativos Render não foram alterados nesta etapa. README, AGENTS e CHANGELOG complementados sem remover histórico. Auditoria de navegador adaptada à arquitetura multipágina, cobrindo páginas, idiomas, teclado/toque, links antigos, filtros, mapas e larguras 320–1920 px. O script anterior de página única foi preservado fora do repositório para consulta. Quatro testes Python novos verificam propriedade dos blocos, scripts, links/canonicals e traduções. A asserção de integração das orientações passou a verificar supervision.html.

Esta estrutura é uma proposta local em avaliação, não uma publicação aprovada. Nenhum commit, push, alteração de Pages ou deploy. Prévia em http://127.0.0.1:8000/, servindo apenas dist/.

Validação final da prévia de cinco páginas: 102 testes Python, build --check, build completo e auditoria de navegador aprovados. Conferidos EN/PT/FR/ZH, teclado/toque, navegação entre arquivos, CV localizado, filtros, mapas, orientações e links antigos; larguras 320–1920 px, sem falhas de assets ou exceções JavaScript. Servidor mantido em 127.0.0.1:8000, somente dist/. Sem commit/push/deploy.


### Pesquisa em rede — página própria na prévia local (11/12/2026)

Titular aprovou destacar a pesquisa em rede como sexta entrada: Início, Perfil, Pesquisa, Rede, Formação e Ferramentas. network.html passa a conter os mapas e cooperações aprovados, retirados de research.html; instituições e afiliações do perfil permanecem em profile.html. A nuvem conceitual de temas continua na apresentação, sem confundir afinidade temática com vínculo institucional.

Página inicial com acesso destacado Pesquisa em rede, em quatro idiomas. Mapa ampliado no computador, painel de instituições e pesquisadores ao lado; em telas pequenas o painel fica abaixo. Mantidos seleção por país/cidade/instituição, mundo/Brasil/França/Réunion, zoom e legendas de vínculos/Brafitec existentes. Removida duplicação de títulos na página para dar prioridade visual ao mapa. Nenhum vínculo, nome, coordenada ou registro novo foi cadastrado.

site-data.js inicializa publicações e mapas somente quando seu respectivo bloco está presente; os catálogos carregados são específicos da página. Links antigos /#collaborations agora encaminham a network.html#collaborations. O antigo /#network conserva o significado de afiliações institucionais no perfil. Navegação, novo destaque e textos têm EN/PT/FR/ZH. Testes de arquitetura e navegador atualizados para seis páginas e isolamento dos dados.

Somente prévia local, sem commit/push/deploy. A reorganização anterior de cinco páginas e esta sexta entrada continuam em avaliação. O site publicado não foi modificado.

Validação final da página Rede: 103 testes Python, build --check e build completo aprovados. Auditoria de seis páginas em EN/PT/FR/ZH, larguras 320–1920 px, teclado/toque, redirecionamentos antigos, mapas e filtros aprovada, sem erros de JavaScript/assets. Prévia visual da rede ampliada conferida; servidor local mantido em 127.0.0.1:8000. Nenhuma publicação.


### Esferas na rede de formação — prévia local (11/12/2026)

A pedido do titular, nós da rede de trabalhos concluídos passaram de cartões arredondados a esferas, com sobrenome e inicial quando há sobrenomes repetidos. Nome completo, nível e ano permanecem no nome acessível/tooltip e no painel; títulos originais e destinos institucionais preservados. Doutorado maior, mestrado intermediário e graduação menor, com área mínima de toque de 44 px.

Paleta inspirada na Viridis e suavizada, aprovada expressamente pelo titular: doutorado lilás #9B8AC4, mestrado verde-azulado #65B7AD e graduação amarelo #D9D580. Legenda e tamanhos redundantes com as cores. Opção Todos os níveis inicial mostra os 43 trabalhos concluídos aprovados (13 de pós-graduação e 30 de graduação), mantendo filtros separados e sem incluir trabalhos em andamento. Os nós representam registros de trabalhos; uma mesma pessoa pode ter mais de um trabalho.

Vocabulário, evidências dos títulos, geração dos dados e lógica de afinidade temática não foram modificados. A visão conjunta mostra relações que a mesma regra existente já permite entre os registros; não demonstra coautoria ou vínculo pessoal. Revisão de conexões e temáticas adiada conforme solicitado. Arraste, seleção, pausa, teclado e redução de movimento preservados.

103 testes Python, build --check, build completo e auditoria de navegador aprovados. Conferidos círculos, proporção dos níveis, legenda, nome acessível, filtros, 43 nós, seleção/destino, quatro idiomas, telas 320–1920 px e toque; sem erros JavaScript/assets. Conferência visual no computador e celular concluída. Sem commit, push ou publicação.


### Exploração temática da rede de formação — prévia local (11/12/2026)

Aprovado testar faixa de temas para reduzir a malha visual. A visão inicial Todos os temas mantém os trabalhos concluídos aprovados, sem linhas. Selecionar um tema filtra os nós pelas associações já derivadas de termos explícitos dos títulos. As contagens dos botões refletem a combinação com o filtro de nível. Temas sem resultados no nível escolhido ficam indisponíveis, exceto o tema ativo, que permanece identificável e mostra estado vazio. Todos os temas restaura a visão geral sem linhas.

Ao selecionar uma esfera dentro de um tema, são desenhadas somente as conexões incidentes nesse trabalho entre os registros visíveis que compartilham o tema; evita-se desenhar a clique completa do grupo. Painel, títulos originais, nomes completos, links institucionais, paleta Viridis suavizada, tamanhos, arraste, teclado, pausa e redução de movimento preservados. Faixa horizontal navegável por toque/teclado, aria-pressed, foco restaurado após seleção e status de filtro anunciado. Tema persiste ao trocar nível e idioma. Ajustado recálculo da disposição quando muda o número de colunas ao redimensionar, evitando sobreposição no celular.

Nenhuma alteração no vocabulário content/supervision_network.json, no derivador scripts/supervision_network.py ou nos catálogos acadêmicos. Foram usados somente temas com evidência já disponível nos trabalhos concluídos aprovados. SAF não foi acrescentado: falta associação confirmada a trabalho concluído; não se presumiu vínculo a partir de orientações em andamento.

103 testes Python, build --check e build completo aprovados. Auditoria ampliada verifica ausência de linhas na visão geral, correspondência exata dos IDs filtrados com as associações existentes, combinação com nível, estado vazio, teclado, persistência/tradução em quatro idiomas, restauração da visão geral e toque; demais páginas/mapas/filtros e larguras 320–1920 px preservados. Sem commit/push/deploy; somente prévia local.


## Doutorados em andamento na rede — 11 de dezembro de 2026

Autorizada prévia local dos nove doutorados em andamento já aprovados, junto aos 43 trabalhos concluídos. O derivador usa exclusivamente os resumos públicos PT/EN desses doutorados, exige quatro traduções e preserva a derivação pelos títulos originais dos concluídos. Nenhum catálogo de orientações ou título provisório foi alterado. Vocabulário ampliado com combustíveis de aviação / pesquisa em SAF, com evidência explícita nos resumos de Thiago e Giulia e no título de Tainara; não implica certificação do combustível.

Situação independente das cores por nível: borda tracejada para doutorados em andamento, borda contínua para concluídos; legenda, rótulos e filtro de situação nos quatro idiomas. Painel apresenta resumo aprovado e situação, sem ano indefinido ou link de tese para trabalho em andamento. Filtros de tema, nível e situação são combináveis. Mestrados em andamento continuam fora desta rede.

Validação: 104 testes Python e build --check aprovados; testes de regressão cobrem resumos autorizados, exclusão de títulos provisórios, registros não aprovados e mestrados em andamento. Prévia local somente; nenhuma publicação ou push autorizado nesta etapa. Esta decisão amplia a restrição histórica de rede apenas com trabalhos concluídos.


## Disposição circular da rede — 11 de dezembro de 2026

Prévia local: substituída a grade inicial por anéis concêntricos no computador e grupos circulares distribuídos verticalmente em telas estreitas para evitar sobreposições. O cálculo considera tamanhos dos nós e margem para movimento antes de definir a altura. Preservados cores, situações, filtros, arraste, teclado e conexões temáticas. Nenhuma mudança nos registros acadêmicos ou publicação. Validação: 104 testes Python, build e auditoria de navegação responsiva aprovados.


## Exploração combinada de temáticas — 11 de dezembro de 2026

Prévia local autorizada: temáticas organizadas em quatro grupos (processos/aplicações, modelagem/métodos, avaliação e recursos/materiais), com botões que quebram em linhas sem faixa de rolagem horizontal. Seleção múltipla cumulativa AND em todos os grupos, contagens contextuais e limpeza. Todos os trabalhos elegíveis por nível/situação continuam visíveis; correspondências destacadas e lista de resultados clicável. Nenhuma linha inicial; seleção de um resultado revela apenas afinidades entre correspondências. Estado vazio explícito, sem novas associações acadêmicas.

Grupos mantidos em content/supervision_network.json, enviados pelo derivador ao componente. Sem alteração dos catálogos acadêmicos, do importador ou dos mapas. SAF + exergia corresponde a Thiago nos dados atuais; adicionar ACV resulta em zero correspondências, pois o resumo aprovado dele não explicita ACV. Não preencher por inferência. Paridade EN/PT/FR/ZH.

Validação: 105 testes Python e build --check aprovados; auditoria inclui combinação SAF/exergia/ACV, zero resultados com todos os nós preservados, remoção individual de filtro e abertura de detalhes. Navegação, teclado, toque e larguras 320–1920 verificadas. Sem push ou publicação.


## Visualização inicial da rede — 11 de dezembro de 2026

Por solicitação do titular, a rede inicia em Mestrado e doutorado (22 trabalhos: 13 concluídos e nove doutorados em andamento). As 12 iniciações científicas e os 18 TCCs permanecem disponíveis pelos filtros próprios e em Todos os níveis. Fundo, paleta, composição circular, situações e combinação temática preservados. Alteração somente na prévia local, sem publicação. Auditoria verifica padrão inicial, persistência entre idiomas e acesso aos dois grupos de graduação.


## Mapa-múndi simplificado — 11 de dezembro de 2026

Prévia local autorizada pelo titular: removida somente a geometria da Antártida do template e reduzida a extensão vertical do viewBox de 575 para 470. Demais países e sua geometria permanecem preservados. Regiões sem cooperações cadastradas usam preenchimento uniforme sem fronteiras internas; países com registros preservam cores, contornos, seleção e teclado. Não foram modificados registros, pesquisadores, instituições ou coordenadas.

Enquadramento inicial calculado pela união dos limites dos países com registros públicos, com margem e proporção geográfica original. Novo botão Enquadrar cooperações nos quatro idiomas recupera esse recorte; Visão mundial continua disponível, sem Antártida. Zoom, arraste, barras, teclas, mapas de Brasil/França/La Réunion e filtros preservados. O enquadramento considera os países dos vínculos, não novos pontos institucionais nem geometrias deslocadas; telas estreitas conservam navegação por zoom.

Validação: 105 testes Python, build --check, sintaxe JavaScript e auditoria completa do navegador aprovados. Regressões conferem ausência de Antártida, extensão vertical, contexto sem fronteiras, botão de enquadramento, reset, países acessíveis, quatro idiomas e telas 320–1920. Prévia em loopback, sem push ou publicação.


## Correção do foco e abertura mundial — 11 de dezembro de 2026

A pedido do titular, o mapa volta a abrir em visão mundial, zoom 100%, sem enquadramento automático das cooperações. Enquadrar cooperações permanece opcional. Substituído o outline retangular dos países SVG por contorno geográfico em foco de teclado; clique não exibe caixa quadrada. Antártida omitida, fundo simplificado e cores preservados. Prévia local, sem publicação.


## Prévia de marcadores, estados e identidade institucional — 11 de dezembro de 2026

Autorizado teste local inspirado em Maps.pptx e intro00.pptx, sem alterar as apresentações. Círculos vazados menores nos mapas nacionais; novos círculos de cidades no mundo usam somente coordenadas já aprovadas. Cor BRAFITEC preservada nos mapas nacionais. Ao passar o mouse, focar pelo teclado ou tocar, conector e ficha de instituições aparecem em transição curta; clique fixa a ficha, Escape/fechar dispensam, e seleção de instituição abre seus detalhes existentes. Locais com múltiplas instituições mostram opções; ausência de logo não gera identidade inventada. Movimento reduzido respeitado.

Estados brasileiros em site/assets/brazil-states.svg derivados da API pública IBGE v3, consulta em 11/12/2026: https://servicodados.ibge.gov.br/api/v3/malhas/paises/BR?formato=application/vnd.geo+json&qualidade=minima&intrarregiao=UF . Contornos convertidos para a projeção já usada pelos marcadores. A identificação de estados com registros é feita geometricamente pelas coordenadas aprovadas. Cores distinguem estados, sem codificar intensidade ou tipo de cooperação. Somente estados com registros recebem destaque e interação; nenhum estado de instituição foi presumido pelo nome.

Identidades visuais em content/map_institutions.json: UnB reutiliza o logo aprovado do site; Université de Lorraine usa a imagem conferida no slide de introdução fornecido pelo titular (site/assets/institutions/lorraine.png). Demais instituições aparecem pelo nome até haver logo confirmado. Não foram importados vínculos históricos da apresentação, dados Scopus nem textos de exemplo. Catálogo de cooperações permanece inalterado.

Implementação isolada em site/map-reveal.js, carregada somente em network.html; build inclui estados e dados de logos com validação de IDs e caminhos locais. Mapa-múndi permanece inicialmente inteiro a 100%, sem Antártida. Prévia somente, sem push ou publicação. Testes: catálogo/geometria/logos, build, navegação, abertura de fichas UnB/Lorraine, estados, Escape, toque e responsividade nos quatro idiomas.


## Navegação geográfica por níveis e Europa — 12 de dezembro de 2026

Autorizada prévia local de navegação progressiva: mapa-múndi inicial a 100% sem fichas institucionais no hover, com um círculo por país cadastrado. Clique no país ou ponto do Brasil/França muda diretamente para a aba nacional correspondente; demais países mantêm consulta de registros existentes. A lista lateral só aparece no mundo após seleção de país sem mapa nacional, evitando sobrecarregar a visão geral. Ver mundo inteiro e Enquadrar cooperações recuperam a visão geral sem fichas.

Nova aba Europa entre Brasil e França. Recorte proporcional da mesma geometria mundial, sem deslocar coordenadas ou importar vínculos dos slides; França, Portugal e Finlândia são os países europeus com registros públicos atuais. Grupos geográficos em content/map_institutions.json. Países e pontos franceses abrem o mapa nacional; Portugal e Finlândia oferecem fichas e detalhes existentes. Logos/conectores institucionais permanecem nos níveis regional e nacional; estados coloridos e França/La Réunion preservados. Paridade EN/PT/FR/ZH, teclado, toque, Escape e responsividade.

Catálogos acadêmicos intactos. Testes Python, build --check e auditoria de navegador cobrem cinco pontos mundiais, ausência de fichas no foco mundial, navegação direta por teclado/clique, Europa com três países existentes, detalhes portugueses e transição Europa → França. Nenhum push ou publicação.


## Múndi com países destacados, sem bolinhas — 12 de dezembro de 2026

A pedido do titular, retirados os marcadores circulares da visão mundial. Países com registros públicos aparecem em verde claro e ficam verde escuro em hover/foco de teclado, com cursor de mão e indicação traduzida Clique para ver colaborações. Mantida navegação direta mundo → Brasil/França e consulta existente para demais países. Nenhuma alteração nos marcadores, conectores ou fichas dos mapas do Brasil, Europa e França. A visão continua inteira a 100% inicialmente. Prévia local somente, sem publicação.


## Brasil por estado e visão integral — 12 de dezembro de 2026

Aprovada prévia com um único verde musgo claro para todos os estados que possuem vínculos cadastrados, ficando escuros em hover/foco. Marcadores vazados e cores de tipos de vínculo preservados; inicialmente ocultos, são revelados apenas no estado explorado, com ativação por mouse, teclado ou toque. O último estado explorado mantém seus marcadores acessíveis enquanto o visitante passa aos pontos ou à ficha. Conector de estado em ocre e de instituição em verde, sem alterar o significado dos vínculos.

Novo botão no mapa brasileiro: Ver todas as colaborações mostra todos os marcadores; Explorar por estado retorna ao modo inicial. Não abre todas as fichas simultaneamente. A seleção não elimina registros nem muda as contagens do catálogo. Mapas mundial, Europa e França preservados.

Logos UFLA e UFBA obtidos de fontes institucionais e conferidos visualmente, com URLs e data em content/map_institutions.json. Arquivos originais locais, sem alteração de identidade gráfica. UFRA e UNIFEI continuam sem logo: consultas oficiais encontraram bloqueios de acesso/certificado; nenhum arquivo foi substituído por imagem não verificada. Demais logos ausentes continuam representados pelo nome. Fontes: https://site.ufla.br/comunicacao/identidade-visual e https://teatro.ufba.br/publicacoes/marcasebrasoes/ .

Prévia local somente, sem push ou publicação. Regressões de navegador conferem marcadores inicialmente ocultos, revelação apenas do Pará, modos integral/estado, foco no DF, identidade UnB/UFLA, distinção dos conectores e acesso por toque.


## Europa com desenho original do PowerPoint e exploração por país — 12 de dezembro de 2026

O titular rejeitou o recorte mundial usado na aba Europa e autorizou usar o desenho de sua apresentação. Extraídos os 46 contornos vetoriais de Maps.pptx, slide 16, Group 3, preservando curvas, posições relativas e proporção 6221676/4549336. Novo site/assets/europe-map.svg contém apenas o desenho, sem círculos, gráficos, conectores ou textos de exemplo do slide. O PowerPoint original não foi alterado ou copiado para o repositório. Build incorpora esse SVG em vez de recortar a geometria mundial.

Interação segue o Brasil: países com vínculos no mesmo tom verde, hover/foco escurece e revela apenas seus marcadores; clique mantém a exploração regional. Ver todas as colaborações mostra todas as cidades europeias, e Explorar por país retorna ao modo inicial. França pode ser explorada nessa aba; sua aba nacional continua acessível pelos controles e diretamente pelo mapa-múndi. Essa decisão amplia a navegação europeia anterior, que pulava diretamente à França. Brasil e demais mapas preservados.

Sete cidades derivadas exclusivamente dos registros públicos já aprovados. O desenho do PPT é esquemático, sem projeção geográfica declarada: content/map_institutions.json mantém enquadramentos por país para representar as coordenadas existentes sobre o desenho. Limites franceses incluem Córsega; não se alteram latitudes, longitudes ou afiliações dos registros. Marcadores são referências visuais de cidades, não localização exata de campus; todos são conferidos dentro do país correspondente pela auditoria.

Validação: 111 testes Python e build --check; navegador verifica sete cidades, contenção dos pontos nos países, exploração regional da França por teclado, seleção portuguesa, modo integral e filtros, quatro idiomas e telas 320–1920. Prévia local, sem push/publicação.


## França com desenho territorial da apresentação — 12 de dezembro de 2026

Autorizada prévia com o desenho vetorial de Maps.pptx, slide 32, Group 5, sem marcadores, percentuais ou conectores de exemplo. Mantidas as proporções e as transformações dos grupos originais: 30 contornos de áreas/fragmentos e um contorno externo sem preenchimento. Não equivale a 30 regiões administrativas. Divisões históricas/esquemáticas da apresentação não são apresentadas como divisão administrativa atual; nota explicativa nos quatro idiomas. La Réunion, seu quadro separado e escala própria foram preservados.

Interação equivalente à do Brasil: áreas com registros em verde musgo claro, hover/foco escurece e revela seus marcadores; fichas e conectores de área/instituição distintos. Ver todas as colaborações mostra todos os pontos e Explorar por área do mapa retorna ao modo inicial. Seleção de La Réunion mantém resultado vazio, sem inventar instituições. Ao explorar uma área metropolitana com o filtro REU ativo, o filtro retorna à metrópole.

Registro gráfico dos cinco pontos calibrado por transformação global do enquadramento, sem alterar latitudes/longitudes acadêmicas. Verificada contenção de Nancy/Épinal no mesmo contorno da Lorraine, Montpellier na área meridional, Nevers na área central e Bordeaux na área sudoeste da apresentação. IDs internos ppt-N identificam apenas formas do desenho, não códigos administrativos oficiais.

Validação: 112 testes Python, build --check, sintaxe JavaScript e auditoria de navegação com foco por área, marcadores inicialmente ocultos, visão integral, logo Lorraine, localidades/áreas, França/La Réunion, quatro idiomas, teclado, toque e telas 320–1920. Brasil e Europa preservados. Prévia local, sem push ou publicação.


## Mapa-múndi original do slide 54 — 12 de dezembro de 2026

Substituído o mapa anterior pelo grupo vetorial Group 2084 de Maps.pptx, slide 54 (World, Winkel projection), por autorização do titular. Novo site/assets/world-map.svg preserva os 278 contornos/fragmentos, transformações internas e proporção visual original 11836907/5528947. Grupo sem preenchimento usado como contorno permanece não interativo; elementos degenerados de tamanho zero não recebem vínculos. Marcadores de exemplo e textos do slide não foram incorporados. Nenhuma cópia do PowerPoint no repositório; original inalterado.

Áreas dos cinco países com vínculos públicos identificadas e conferidas no desenho: Brasil, França, Portugal, Finlândia e Taiwan. A forma da França reúne metrópole e fragmentos ultramarinos; sua cor indica país, não nova colaboração em cada território. Vínculos e coordenadas dos catálogos preservados. Verde claro, hover/foco escuro, mãozinha e dica traduzida continuam; Brasil e França abrem suas abas diretamente. Sem bolinhas na visão mundial.

Build incorpora o SVG por placeholder e valida países e traduções também nos assets dos mapas. Zoom inicial 100% agora ajusta o desenho inteiro pela menor dimensão disponível, mantendo proporções, centralização e botões de navegação. Brasil, Europa, França e La Réunion preservados.

Validação: 113 testes Python, build --check e auditoria completa do navegador, com proporção original, altura integral, ausência de pontos de exemplo, acessibilidade, clique no contorno francês correto, navegação direta, zoom, quatro idiomas e telas 320–1920. Prévia local somente, sem push ou publicação.


## Enquadramento compacto do múndi a 100% — 12 de dezembro de 2026

Reduzido o espaço vazio abaixo do mapa mundial: a altura do viewport passa a acompanhar a proporção do desenho e a largura disponível, respeitando o limite de altura em telas grandes. Zoom ampliado continua com viewport estável e rolagem; não altera geometria ou proporções. Reduzido também o espaçamento inferior da seção somente na visão mundial geral. Mapas internos preservados. Regressão de navegador confere diferença máxima de dois pixels entre desenho e viewport a 100%. Prévia local, sem publicação.


## CIRED / Paris-Saclay — cooperação e logos na prévia — 12 de dezembro de 2026

O titular solicitou incluir a cooperação ligada ao acolhimento de Marcela Cardoso Rodrigues e localizar seus responsáveis nos documentos privados. O plano de pesquisa identifica Thierry Brunelle e Emma Jagu Schippers no CIRED / Université Paris-Saclay, vinculados ao CIRAD; parecer de retorno confirma o intercâmbio. Documentos consultados somente para conferência, sem cópia, identificadores de estudante, assinaturas, contatos privados ou títulos provisórios no repositório.

Incluído fr-cired-paris-saclay em content/collaborations.json como vínculo acadêmico documentado, não acordo institucional formal ou parceria ativa presumida. Mantidos intactos os registros CIRAD de Montpellier. Cidade Nogent-sur-Marne confirmada na página institucional do CIRED (Campus du Jardin Tropical); coordenadas de referência da cidade 48.837, 2.4811 consultadas na API oficial francesa geo.api.gouv.fr (comuna 94052), não endereço exato de campus. Catálogo passa de 33 para 34 registros públicos na prévia; Europa de sete para oito cidades, França de cinco para seis cidades. Publicações e orientações não foram alteradas.

Logos oficiais CIRED e Université Paris-Saclay conferidos visualmente e preservados sem recoloração/corte. Paris-Saclay usa o cartucho indicado para parceiros externos. Arquivos locais em site/assets/institutions/cired.png e paris-saclay.jpg; fontes e data em content/map_institutions.json. O componente permite logo principal mais logos associados com nomes acessíveis, sem fundir identidades institucionais.

Pendência para publicação pública: a página de menções legais do CIRED exige autorização prévia por escrito para uso de seu nome/logo. Uso nesta etapa limitado à prévia local; public_use_permission permanece pending nos metadados. Antes de publicação, verificar essa autorização ou retirar o logo CIRED do artefato público, mantendo apresentação textual adequada. Fonte: https://www.centre-cired.fr/mentions-legales-et-credits/ . Paris-Saclay: https://www.universite-paris-saclay.fr/luniversite/media-et-communication/logos-de-luniversite-paris-saclay . Localização CIRED: https://www.centre-cired.fr/contact-et-infos-pratiques-2/ .

Validação: 115 testes Python e build --check; auditoria de navegador verifica dois logos na ficha, oito cidades europeias, seis cidades francesas, Nogent-sur-Marne na área do desenho correspondente, teclado, toque, quatro idiomas e telas 320–1920. Sem envio ao GitHub ou publicação.


## Montpellier e projeto EcoPAL em La Réunion — 12 de dezembro de 2026

A pedido do titular, incluído fr-montpellier-biowooeb como identificação explícita da Université de Montpellier na afiliação conjunta BioWooEB/CIRAD do artigo já aprovado DOI 10.1016/j.fuel.2021.121353. Preservados o registro histórico CIRAD/LEA 2019–2023 e o registro de coautoria; não se presume acordo institucional ativo. Nomes conferidos: Kévin Candelier e Jean-Michel Commandré, além de Patrick Rousset já registrado. Nenhum artigo foi acrescentado ou contado novamente no catálogo de publicações.

Incluídos três participantes documentados do projeto EcoPAL em La Réunion: CIRAD BioWooEB e ARMEFLHOR em Saint-Pierre, EcoPAL / Initiatives OI em Le Port. A missão científica confirma colaboração com EcoPAL/CIRAD e Patrick Rousset; a documentação pública do projeto confirma ARMEFLHOR como participante. Registros descrevem ACV de biochar de pallets e substratos hortícolas, sem resultados não publicados, cronogramas, dados pessoais ou inventários proprietários. Somente Patrick Rousset foi nominalmente associado à missão; não foram inferidos outros responsáveis. Relatórios privados consultados não foram copiados. Catálogo local passa de 34 a 38 registros públicos; isso não equivale a 38 acordos formais ou instituições distintas.

Coordenadas de referência das cidades verificadas na API oficial geo.api.gouv.fr: Saint-Pierre 97416 (-21.309,55.5044), Le Port 97407 (-20.9459,55.3038). Fonte acadêmica: https://pluginlabs.univ-reunion.fr/fiche/biowooeb-biomasse-bois-energie-bio-produits/ ; confirmação do projeto: https://www.armeflhor.fr/wp-content/uploads/2025/06/Rapport-dactivite-2024_11-06_VF.pdf . A localização de instituição na cidade não identifica a localização exata de ensaios/campus.

França preserva exploração por área e botão de visão integral; La Réunion ganha dois marcadores de cidades e três participantes, revelados por hover/foco/clique no território ou pelo filtro REU. Europa exclui explicitamente REU dos marcadores, fichas por país e opções de cidades, conservando oito cidades europeias. Múndi continua sem bolinhas, com navegação direta à França; Réunion é consultada em seu quadro territorial.

CIRED passa a usar o rótulo localizado Região de Paris — Nogent-sur-Marne, preservando cidade e coordenadas reais; não foi transferido para Paris nem para o campus de Saclay. Quatro idiomas nos filtros, fichas e rótulos acessíveis.

Logos oficiais CIRAD, Université de Montpellier, Arts et Métiers, ISAT e EcoPAL conferidos visualmente e guardados em site/assets/institutions/, fontes/data em content/map_institutions.json. Montpellier mostra CIRAD e UM conjuntamente na ficha de afiliação; Arts et Métiers permanece em Bordeaux, ISAT em Nevers. ARMEFLHOR permanece com identificação textual, sem logo: acesso à imagem oficial não concluído, e termos exigem autorização para reprodução. Arts et Métiers também orienta solicitar autorização de uso; registrada pendência de uso público, além da pendência anterior do CIRED. Conferir permissões antes de qualquer publicação. Fontes: https://www.armeflhor.fr/mentions-legales/ e https://artsetmetiers.fr/fr/logotype-et-charte-graphique-arts-et-metiers .

Prévia local somente. Sem push, publicação, alteração de publicações, importadores ou dados das orientações.

Validação desta etapa: 118 testes Python aprovados; build --check e sintaxe JavaScript sem erros. Auditoria das seis páginas aprovada em EN/PT/FR/ZH, telas de 320 a 1920 px, teclado e toque; inclui logos de Montpellier/CIRED, rótulo da região de Paris, dois marcadores/ três participantes de Réunion e manutenção de oito cidades na Europa.


## Logos separados em Montpellier — 12 de dezembro de 2026

Correção solicitada pelo titular: CIRAD usa somente seu logo, e Université de Montpellier usa somente o logo da universidade. Retiradas associações cruzadas de logos nas duas entradas de Montpellier; preservados registros, coautores, afiliações e evidências bibliográficas. A associação CIRED/Paris-Saclay permanece inalterada. Prévia local, sem publicação.


## Cobertura de logos Brasil/Europa — 12 de dezembro de 2026

A pedido do titular, completadas 17 identidades gráficas antes ausentes, atendendo 22 registros. Todos os 34 registros públicos representados nos mapas do Brasil e da Europa agora possuem logo local explícito; registros de uma mesma instituição podem compartilhar a mesma imagem. Embrapa usa a marca institucional comum em suas unidades, UFRA em seus dois campi e LPF nas duas modalidades de vínculo. Isso não altera nomes, vínculos ou contagens acadêmicas.

Adicionados LPF, Embrapa, UFRA, UEMASUL, Ibict, UNIP, IFB, UFPB, Poli/USP, UFTM, UFV, UFES, IFG, UNIFEI, Técnico ULisboa, LUT e Mines Nancy. Preservadas cores, proporções e fundo claro das fichas; evitadas versões brancas ilegíveis. Montpellier continua com um logo por instituição, sem associações cruzadas.

Fontes, arquivos e particularidades em docs/MAP_LOGOS.md e content/map_institutions.json. UFRA obtida no portal institucional parceiro INPA após bloqueios no portal próprio; Ibict usa cópia isolada do periódico Global Academic Nursing, visualmente comparada com identidade publicada pelo próprio Ibict. Não se atribui a esse download origem oficial inexistente. LUT usa marca depositada no portal finlandês de informações de pesquisa; Técnico utiliza assinatura principal colorida de 2026 do pacote oficial.

UNIP e LUT preservam vetores SVG estáticos. Build passa a aceitar esse formato nos logos, com validação de tamanho, UTF-8, raiz/elementos permitidos e bloqueio de DTD, entidades, scripts, eventos, importações CSS e referências externas. Nenhuma dependência adicionada. Imagens servidas localmente, sem chamadas externas durante a consulta às fichas.

Prévia local somente; sem push/publicação. ARMEFLHOR de La Réunion permanece fora deste escopo de Brasil/Europa, com identificação textual. Mantidas pendências de autorização pública CIRED/Arts et Métiers.

Validação: 120 testes Python aprovados, build --check e build completo sem erros. Auditoria de navegador percorreu todas as cidades dos mapas brasileiro e europeu, confirmou imagem em cada instituição e decodificação de todos os logos, além dos testes existentes em EN/PT/FR/ZH, teclado, toque e telas 320–1920. Sem erros de JavaScript ou assets.


## Logo ARMEFLHOR na prévia de La Réunion — 12/12/2026

Incluído logo ARMEFLHOR na própria ficha, obtido no diretório institucional da Associação Francesa de Agroflorestas e conferido visualmente. Nenhuma alteração nos vínculos ou localização. Fonte: https://www.agroforesterie.fr/nos-partenaires/ . Mantida pendência de autorização escrita para uso público registrada nas menções legais ARMEFLHOR; prévia local somente. Esta inclusão substitui a indicação textual sem logo da etapa anterior.


## Capas dos periódicos e identidade EUBCE — prévia local, 12/12/2026

Autorizada pelo titular a ilustração das referências com capas de periódicos e o símbolo EUBCE (sigla confirmada em resposta à consulta). Criado content/publication_media.json, sem alterar catálogos acadêmicos ou importadores. Incluídas 25 capas representativas, identidade SciELO de Materials Research e uma pendência explícita de MOJ Civil Engineering. Os 49 artigos cujos 26 periódicos têm imagem passam a exibir miniatura ao lado do ano; a referência restante permanece textual. Nota e textos alternativos em quatro idiomas esclarecem que a capa pode pertencer a outra edição, sem atribuir destaque de capa ao titular.

EUBCE usa símbolo genérico oficial somente no prêmio eubce-2026. O código atual não possui seção independente de participações em congressos; nenhuma nova participação foi criada. Aplicado logo ARMEFLHOR à própria ficha de Saint-Pierre em La Réunion, com origem institucional parceira e autorização pública ainda pendente.

Build incorpora o novo catálogo somente nas páginas Pesquisa/Perfil, valida caminhos e assinaturas das imagens e vincula imagens de eventos a prêmios aprovados. Miniaturas responsivas, lazy loading e originais preservados. Sem PDFs de artigos no repositório, sem modificar links DOI, metadados, CV ou importação Lattes. Fontes e créditos em docs/PUBLICATION_MEDIA.md. Antes de publicação, conferir condições de reutilização das capas e identidades. Prévia local somente, sem push/deploy.

Validação: 124 testes Python aprovados; build --check, build completo e sintaxe JavaScript sem erros. Navegador conferiu 49 miniaturas de periódicos carregadas, EUBCE, ARMEFLHOR, preservação do ano editorial 2022, filtros/expansão, quatro idiomas, teclado/toque e telas 320–1920, sem erros de assets/JavaScript. Capturas de computador/celular guardadas fora do repositório.


## Linha do tempo animada do Perfil — prévia local, 12/12/2026

O titular confirmou o slide 1, Apresentação pessoal, de intro00.pptx como referência e autorizou testar a adaptação animada no Perfil, com foto reenquadrada, sem publicação. Datas explicitamente confirmadas: graduação 2007–2012 (substitui 2013 no slide), mestrado 2013–2015, doutorado 2015–2018, professor na UnB desde 2019. Não se atribuiu 2019 ao início da bolsa PQ-2.

Novo content/career.json mantém quatro marcos e textos em EN/PT/FR/ZH. scripts/career_timeline.py valida períodos, ordem, traduções e logos e gera lista ordenada legível sem JavaScript; site/career-timeline.js atualiza idioma e adiciona revelação progressiva por IntersectionObserver ao entrar na tela. Botão Repetir animação acessível por teclado. Preferência de redução de movimento suprime animação e botão. No desktop, percurso ascendente em quatro etapas; tablet em duas colunas e celular em sequência vertical. Nota esclarece espaçamento ilustrativo, não escala temporal quantitativa.

Incluídos logos FEUP, Petrobras, LERMAB e UnB extraídos dos arquivos de imagem do slide, sem cópia/alteração do PowerPoint. Lorraine, PCMEC e LEA reutilizam assets aprovados. O símbolo UnB é enquadrado em CSS a partir da assinatura do slide, sem mudar o arquivo da marca; a versão branca usada sobre fundos escuros não foi aplicada sobre fundo claro. Nomes completos acessíveis. FEUP aparece como mobilidade e Petrobras como experiência de pesquisa, sem atribuir novos diplomas, cargos ou datas individuais a esses vínculos. Fontes desses fatos são a apresentação confirmada pelo titular e os textos acadêmicos já aprovados.

Foto original site/assets/edgar-silveira.jpg preservada byte a byte: o reenquadramento usa moldura com proporção fixa, overflow e zoom CSS de 1.28, reduzindo espaço acima da cabeça sem ampliar a largura máxima de 128 px (96/85 px em telas pequenas). Não foi feita alteração gerativa do rosto nem substituição da imagem.

Timeline incorporada somente em profile.html por scripts/page_layout.py e placeholder do template site/index.html. Demais páginas, mapas, importadores, métricas, catálogo de publicações e CV preservados. Prévia local somente, sem push/deploy. Fonte privada de referência permanece fora do repositório.

Validação: 128 testes Python aprovados, build --check e build completo sem erros. Auditoria de navegador verificou animação automática com movimento normal, replay, modo de movimento reduzido sem conteúdo oculto, logos carregados, quatro idiomas e períodos aprovados, largura compacta da foto, disposição vertical no celular e telas 320–1920. Regressões das seis páginas preservadas, sem erros JavaScript/assets. Capturas fora do repositório.


## CNPq no marco de professor — prévia local, 12/12/2026

A pedido do titular, o marco Professor na UnB passa a mencionar a atuação atual como pesquisador de produtividade do CNPq (PQ-2), nos quatro idiomas. A descrição usa Atualmente para distinguir essa condição do ingresso na UnB em 2019, sem atribuir data de início à bolsa. Demais marcos e dados preservados; sem publicação.


## Logos do Perfil, transparência e prêmios — prévia local, 12/12/2026

Solicitações consecutivas do titular: retirar caixas brancas de FEUP/Petrobras na trajetória, ilustrar os demais prêmios como a EUBCE e incluir logos LEA/PCMEC no bloco institucional Com raízes em Brasília. Todos implementados somente na prévia local.

Petrobras: PNG colorido vertical com alpha real obtido do pacote oficial https://petrobras.com.br/documents/d/f3a44542-113e-11ee-be56-0242ac120002/pacote_marca_petrobras_2024?download=true , membro Arquivos marca Petrobras/Principal_v_cor_RGB.png, salvo em site/assets/institutions/petrobras-transparent.png. Source page https://petrobras.com.br/quem-somos/nossa-marca . Conferido alpha=0 no canto e preservação das letras BR brancas. Original anterior preservado.

FEUP: a ferramenta de imagem bloqueou a tentativa de edição automática do brasão. Não foi produzido nem usado logo redesenhado. O arquivo JPEG original da apresentação permanece intacto; CSS mix-blend-mode:multiply integra seu branco ao fundo claro somente na trajetória. Isso remove visualmente o retângulo, mas não transforma o JPEG em PNG transparente. Variantes do manual oficial consultadas; os exemplos PNG disponíveis eram opacos e o pacote de versões não pôde ser obtido. Não substituída a marca aprovada por uma variante inventada. Nenhum fallback de API ou edição generativa utilizado.

LEA e PCMEC: reutilizados assets locais transparentes aprovados nos respectivos cartões institucionais de profile.html#network, com dimensões limitadas e nomes acessíveis. Textos, links e vínculos preservados.

Os oito prêmios agora têm identidade visual em content/publication_media.json: ABCM genérica sem selo comemorativo para os três prêmios ABCM; BBC genérica sem ano para BBC 2025; France Alumni para Prix Alumni; COST para o contexto FP1407; assinatura SFB para o prêmio SFB; EUBCE já existente. COST contextualiza o evento e não se apresenta como um novo selo de premiação SWST verificado. BBC obtida no site atual, mas a imagem é genérica e não inclui III/2027. SFB usa o arquivo original da assinatura institucional, com enquadramento CSS que mostra somente o bloco completo do SFB à esquerda. Sem inventar troféus, medalhas, datas, entidades concedentes ou associações. Catálogo awards.json inalterado.

Alt dos ícones atualizado nos quatro idiomas para Identidade da organização ou do evento. SVG COST estático passa pelo mesmo validador restritivo já usado nos logos dos mapas; demais imagens são PNG/JPEG validados. Fontes/data no catálogo de mídias. Originais e documentação preservados, sem push/deploy.

Validação desta etapa: 128 testes Python aprovados, build --check e build completo sem erros; auditoria das seis páginas em quatro idiomas, teclado/toque e telas 320–1920 sem erros. Conferidos carregamento dos oito ícones de prêmios e dos dois logos institucionais, CSS da FEUP e PNG transparente Petrobras. Capturas visuais do Perfil, instituições e prêmios salvas fora do repositório.


## Correção do fundo FEUP durante a animação — prévia local, 12/12/2026

A checagem anterior da mistura do JPEG cobria o modo sem movimento e não detectou o fundo branco durante a animação. A faixa de logos agora fornece fundo explícito da mesma cor da página dentro de um contexto de mistura isolado; ao concluir a entrada, a classe de animação é removida. O JPEG original permanece intacto, sem afirmar transparência real no arquivo.

Regressão de navegador cobre movimento normal, término e redução de movimento. Captura durante a animação confirmou que o canto branco da FEUP aparece como RGB 245/247/244, igual ao fundo da página. 128 testes Python e build --check aprovados. Sem publicação.


## Escada da trajetória acadêmica — teste local, 12/12/2026

Por solicitação do titular, a linha crescente do Perfil foi adaptada para quatro patamares com personagem vetorial minimalista decorativo. Percurso de 12 segundos, pausas nos marcos e botão de repetição; sem loop automático. Datas, textos, catálogos e logos aprovados preservados. A trajetória continua uma lista estática acessível, disponível sem JavaScript; personagem e caminho são decorativos, sem novas informações acadêmicas. Em telas pequenas a disposição é vertical; redução de movimento mostra o destino estático e oculta a repetição. Movimento interrompido ao ativar essa preferência. A geometria acompanha redimensionamento e carregamento das fontes.

Implementação em scripts/career_timeline.py, site/career-timeline.js e site/styles.css; auditoria tests/browser_navigation.cjs ampliada para aguardar o percurso e verificar personagem/degraus. 128 testes Python e build --check aprovados; build gerado em pasta temporária externa e copiado para dist devido a bloqueio de diretório pelo Windows, sem edição manual do artefato. Capturas de avaliação fora do repositório. Nenhum envio ou publicação autorizado nesta etapa.

Auditoria completa de navegação aprovada nos quatro idiomas e larguras de 320–1920 px, com teclado, toque, replay e preferência de movimento reduzido. Incluída proteção para redesenho em elementos desconectados/sem largura durante navegação.

Na repetição da auditoria foi identificada e corrigida uma condição intermitente no replay: o timestamp do quadro pode anteceder a chamada performance.now() que inicia o percurso no mesmo frame. Progresso limitado ao intervalo 0–1 antes de calcular o segmento, evitando índice negativo.


## Saltos na escada do Perfil — prévia local, 12/12/2026

Refinamento autorizado pelo titular: o personagem caminha até cada subida, salta em arco e aterrissa com compressão e retorno amortecido antes de continuar. O ponto de apoio permanece nos pés; braços/pernas caminham somente fora do salto e da aterrissagem. Preservados percurso de 12 segundos, pausas, datas, logos, textos, quatro idiomas e redução de movimento (destino estático, sem saltos). No móvel vertical, o salto é menor para manter a leitura. Nenhum catálogo acadêmico alterado e nenhuma publicação.

Arquivos funcionais: site/career-timeline.js e site/styles.css. A auditoria tests/browser_navigation.cjs verifica fases de salto e aterrissagem, deformação amortecida e término do percurso. 128 testes Python e build --check aprovados.

Auditoria completa aprovada nas seis páginas, quatro idiomas, teclado/toque e telas 320–1920, sem erros JavaScript ou assets. Altura do arco ajustada proporcionalmente à subida para ultrapassar a quina do degrau.


## Ampliação da atuação editorial e revisão por pares — prévia local, 12/12/2026

O titular solicitou os periódicos completos e suas imagens e confirmou em duas capturas a lista de 21 periódicos do Lattes. A primeira busca por nomes de tags não localizou as atividades; a extração correta reutiliza editorial_records de scripts/compare_lattes.py, que lê os vínculos institucionais. Os dois arquivos privados disponíveis fornecem os mesmos registros. Nenhum XML, vínculo institucional completo, manuscrito, parecer ou contato privado foi copiado.

content/editorial.json contém agora 26 registros: 21 periódicos distintos como revisor confirmados pelas capturas/XML, mais Energy e Processes já aprovados e preservados, e três vínculos editoriais. Algorithms, repetido no XML, foi reunido em uma única entrada de periódico/papel/ano. Os cargos anteriores de Review Editor em Frontiers in Energy Research e Associate Editor em BioEnergy Research permanecem intactos. Frontiers in Bioengineering and Biotechnology foi incluído como membro de corpo editorial, conforme XML, sem elevar o papel a editor associado. Novos registros usam situação documented, sem presumir exercício atual. Datas documentadas preservadas; títulos de periódicos normalizados para apresentação, retirando Online e o identificador incompleto de Case Studies in Thermal Engineering.

site/editorial.js usa imagens de content/publication_media.json, com capas, identidades e alt nos quatro idiomas. AIMS Energy usa imagem institucional do periódico; os dois Frontiers usam a identidade oficial da editora, com rótulo explícito. Os demais têm capas representativas. Fontes, uso secundário para a capa Wiley e limites em docs/PUBLICATION_MEDIA.md. site/styles.css mantém as cores e os cartões existentes com miniatura lateral e adaptação móvel; site/index.html inclui a nota já traduzida das imagens. Sem dependências, serviços externos no navegador ou alteração dos importadores.

O CV continua derivando do mesmo catálogo aprovado e passa a incluir o terceiro vínculo editorial; não houve edição manual do gerador ou das publicações selecionadas. tests/test_cv.py atualiza a contagem esperada. tests/test_publication_media.py confere cobertura dos periódicos, deduplicação, cargos anteriores e identidade da editora; scripts/build.py valida identity_scope. tests/browser_navigation.cjs verifica 23+3 cartões, carregamento das 26 imagens e alt localizado. 129 testes Python e build --check aprovados. Somente avaliação local; nenhum push/deploy.

Auditoria de navegador concluída sem erros: 26 imagens decodificadas, 23 cartões de revisão e três editoriais, seis páginas, quatro idiomas, teclado/toque e telas 320–1920. Prévia disponível em http://127.0.0.1:8000/profile.html#editorial; servidor somente em loopback. README atualizado na contagem da atuação editorial.


## Revisão por pares: quatro cartões e expansão — prévia local, 12/12/2026

A pedido do titular, Journal Peer Reviewing abre com quatro periódicos. Como a solicitação citou seis nomes, adotada a ordem indicada: Energy Conversion and Management, Energy, Progress in Energy and Combustion Science e Biomass & Bioenergy inicialmente; Journal of Cleaner Production e Fuel são os dois seguintes ao expandir. A prioridade é escolha editorial de apresentação, sem alegar ranking bibliométrico. Os 23 registros e suas imagens continuam preservados. Os três vínculos editoriais permanecem integralmente visíveis em grupo separado.

Ordem em content/editorial.json via display_order opcional, validado em scripts/build.py como inteiro positivo apenas para revisão. site/editorial.js implementa estado local de expansão, ordenação, prévia de quatro, contagem dinâmica e aria-expanded; mudança de idioma preserva expansão. site/index.html fornece botão estável com aria-controls e mesmo estilo das publicações; site/styles.css garante que cartões hidden não ocupem espaço nem recebam foco. Rótulos EN/PT/FR/ZH em content/translations.json. Não houve exclusão de registros, alterações de cargos/datas, capas ou importadores.

129 testes Python e build --check aprovados; testes de navegador ampliados para ordem dos seis destacados, quatro/23 cartões, Enter, toque e rótulos localizados. Sem publicação.

Auditoria completa aprovada: seis páginas, quatro idiomas, telas 320–1920, expansão/recolhimento por Enter e toque, ordem editorial e ausência de erros de JavaScript/assets. Servidor local mantido em 127.0.0.1:8000.


## Rótulo institucional no Perfil — prévia local, 12/12/2026

Corrigido navNetwork em inglês de Network para Institutions: o submenu refere-se aos cartões LEA/PCMEC, e não aos mapas. PT Instituições, FR Institutions e ZH 所属机构 já expressavam esse sentido e foram preservados. Mantidos #network, links antigos e navNetworkPage da página dos mapas. Build e build --check aprovados; resposta HTTP local conferida. Sem publicação.


## Patamares completos da escada — prévia local, 12/12/2026

Prolongados os trechos horizontais antes do marco 2007–2012 e depois do marco 2019–presente até as margens internas da trajetória. A geometria responsiva em site/career-timeline.js e o caminho estático em scripts/career_timeline.py receberam as terminações; no móvel vertical há prolongamentos curtos nas extremidades. Percurso e saltos do personagem, marcos, datas, textos e logos preservados. tests/browser_navigation.cjs verifica que o caminho ultrapassa os dois marcos extremos. 129 testes Python, sintaxe JavaScript e build --check aprovados; build atualizado localmente. Sem publicação.


## Venn das lentes de pesquisa — prévia local, 12/12/2026

Por solicitação do titular, a entrada Research Areas passa a destacar um Venn interativo com três abordagens propostas na conversa: experimentação, modelagem e avaliação integrada. Paleta suave já aprovada na rede de formação (#9B8AC4, #65B7AD, #D9D580), com transparência nas sobreposições. As áreas dos círculos e interseções são conceituais, não representam intensidade, contagens ou relações acadêmicas verificadas.

Três lentes, três interseções e integração central são selecionáveis por botões nativos, teclado e toque; clique nos círculos equivale aos botões das lentes. Painel lateral no computador e inferior no móvel mostra descrição e palavras-chave; aria-pressed, aria-controls, nomes acessíveis traduzidos e anúncio polido da atualização. Mudança de idioma preserva a seleção. Quatro idiomas em content/translations.json; nenhuma associação com projetos, publicações, estudantes ou instituições foi inferida.

Os quatro cartões/diagramas anteriores e textos científicos permanecem integralmente disponíveis em Explorar temas de pesquisa (details/summary), recolhido inicialmente. Com JavaScript indisponível, o texto integrado inicial e os temas continuam acessíveis; a seleção dinâmica depende de JavaScript. Projetos, fotos e vínculos de websites/redes sociais serão tratados em etapa própria; nenhum catálogo de projetos alterado aqui.

Arquivos funcionais: site/index.html, novo site/research-venn.js, site/styles.css, content/translations.json e scripts/page_layout.py (script restrito a research.html). tests/browser_navigation.cjs cobre as sete seleções, foco/Enter, expansão dos temas preservados, quatro idiomas/seleção persistida e toque no móvel. 129 testes Python, sintaxe JavaScript, build --check e build aprovados; auditoria completa das seis páginas em EN/PT/FR/ZH e telas 320–1920 sem erros. Capturas de computador/celular conferidas e guardadas fora do repositório. Somente prévia local, sem push/deploy.


## Ajuste do centro do Venn e consulta aos projetos — prévia local, 12/12/2026

Integration foi elevado de 48% para 44% da altura do diagrama, com texto sem fundo/borda/sombra no estado normal, inclusive quando selecionado. A caixa discreta aparece somente em hover ou foco visível por teclado; seleção e nomes acessíveis preservados. CSS em site/styles.css e regressão no navegador para transparência normal, posição e hover.

A pedido do titular, consultada a exportação privada mais recente disponível (ZIP de novembro de 2026), por extract do importador seguro, sem atualização de catálogo. Encontrados 22 registros de projeto: 14 marcados EM_ANDAMENTO, sete CONCLUIDO e um DESATIVADO. Dos 14, 11 têm natureza pesquisa, dois ensino e um extensão. Há 13 títulos distintos em andamento; INCT INOVALIGNO aparece em pesquisa e extensão, mantidos separados na revisão. A situação no snapshot não confirma atividade atual. Agrolearning não foi identificado pelo nome no título ou descrição; não foi inferida equivalência.

Preparada conferência mínima fora do repositório com título, início/fim, natureza e situação da fonte, todos pendentes; sem XML, IDs, nomes de estudantes ou descrições internas copiados. content/projects.json, catálogos acadêmicos e interface dos projetos inalterados nesta etapa. Inclusão de projetos reais, fotos, papéis, instituições e canais oficiais depende de revisão própria. Build e build --check aprovados. Sem publicação.

Validação final: 129 testes Python e auditoria das seis páginas aprovados, incluindo estado normal/hover do centro, teclado, quatro idiomas e telas 320–1920. Captura conferida com Integration sem caixa e elevado no Venn.


## Projetos e programas reais — prévia local, 12/12/2026

O titular aprovou a organização em Pesquisa científica; Pesquisa aplicada e inovação; Formação, redes e extensão, com filtros separados por atuação/situação e quatro cartões iniciais. Confirmou coordenação regional do BRAFITEC, participação na comissão do PRH-57, coordenação UnB–IST e do gêmeo digital e coordenação da parte brasileira de La Réunion. A transcrição dos valores de financiamento foi ambígua: nenhum valor ou financiador novo foi incluído. O cruzamento dos integrantes do XML marcou o titular como responsável em bio-hidrogênio, ACV de SAF, biomassa amazônica, BRAFITEC, UnB–IST e gêmeo digital; correções expressas do titular prevalecem sobre o indicador do XML para distinguir escopos de coordenação.

content/projects.json agora preserva os quatro antigos registros temáticos como public:false e acrescenta 13 projetos/programas reais aprovados para avaliação local. Não foram apagados registros: os temas científicos continuam no bloco recolhível do Venn. Dois destaques: Bio-hidrogênio/Amônia Verde e BRAFITEC. Ordem inicial: esses dois, ACV de SAF e biomassa amazônica; demais coordenados vêm a seguir. São cinco projetos no grupo científico, cinco no aplicado/inovação e três em formação/redes/extensão. Agrupamento é organização editorial por objetivo, sem classificar agência de fomento, presumir pesquisa fundamental ou participação empresarial.

Papéis: cinco coordenadores sem qualificador territorial, BRAFITEC como coordenador regional, La Réunion como coordenador da parte brasileira, PRH-57 como membro de comissão e cinco pesquisadores participantes. Filtro Coordenação reúne os sete primeiros; Participação reúne comissão e participantes. Todos os 13 constavam em andamento no snapshot Lattes consultado; isso não estabelece coleta ao vivo. Há um cartão INCT INOVALIGNO com source_natures research/extension preservando as duas frentes registradas, sem dupla contagem ou alteração da fonte. Agrolearning não foi incluído nem associado automaticamente a outro título. Títulos registrados originais preservados separadamente de títulos curtos e resumos editoriais nos quatro idiomas.

Contexto institucional restrito às atuações que contêm os projetos no Lattes: UnB, CIRAD, UFPR e Embrapa, sem apresentar essa lista como consórcio completo nem inferir parceiros, empresas, pesquisadores, publicações, resultados ou vínculos com o Venn. Nenhum identificador Lattes, contato pessoal, estudante, descrição interna, XML, código de motor ou dado licenciado foi copiado.

Nova apresentação em site/project-cards.js e site/index.html: grupos combinados com atuação e situação; contagem dinâmica; expansão/recolhimento em quatro cartões; vazio explícito; detalhes com título original, contexto institucional e natureza dupla quando aplicável. Idioma preserva filtros, expansão e detalhes abertos. site/styles.css conserva a identidade dos cartões, com destaque escuro e filtros responsivos sem rolagem horizontal.

Arquitetura preparada para fotos locais autorizadas com alt nos quatro idiomas, realizações revisadas e canais HTTPS (website, Instagram, publicações). Esses campos permanecem vazios porque não foram confirmados materiais para esta etapa; não há botões ou imagens inventados. scripts/build.py extrai validate_projects e valida metadados públicos, idiomas, papéis, períodos, canais sem credenciais e imagens locais raster; mantém o filtro public no bundle. Os quatro registros temáticos arquivados não são enviados ao artefato.

Validação: 133 testes Python aprovados, build --check e build completo aprovados. Novo tests/test_projects.py cobre papéis/escopos, prioridade, preservação do INCT/temas e bloqueio de campos privados, orçamento não previsto, URLs inseguras e fotos externas. tests/browser_navigation.cjs cobre os 13 projetos, quatro iniciais, filtros combinados, vazio, reset, expansão/Enter/toque e tradução dos papéis. Auditoria completa aprovada nas seis páginas, EN/PT/FR/ZH e telas 320–1920, sem erros de JavaScript/assets. Capturas desktop/móvel conferidas fora do repositório. README atualizado na contagem da prévia. Nenhum push, deploy ou publicação; site remoto permanece como estava.


## Correção de atuação e logos de fomento — prévia local, 12/12/2026

O titular corrigiu amazon-biomass para pesquisador participante, prevalecendo sobre FLAG-RESPONSAVEL SIM no XML. Mantida a posição visual aprovada, mas o projeto deixa o filtro Coordenação. São agora seis registros de coordenação e sete de participação (incluindo comissão PRH). Bio-hidrogênio e BRAFITEC continuam com os respectivos papéis de coordenador e coordenador regional, sem alteração de escopo.

Autorizado usar os financiadores já declarados no XML. Matriz: FAPDF em bio-hidrogênio e nitrogênio reativo; CNPq em biomassa amazônica e INOVALIGNO; ANP no PRH-57, como apoio em bolsas. CAPES aparece no BRAFITEC como apoio ao programa confirmado, pois o campo financiador está vazio no XML. Nenhum logo aplicado indiscriminadamente aos 13 projetos e nenhuma ausência convertida em declaração de projeto sem financiamento. Valores, contratos, IDs e dados privados não incorporados.

content/project_funders.json separa identidades/proveniência de funding em content/projects.json. Seis PNGs oficiais com alpha real em site/assets/funders/: CAPES, CNPq claro/escuro, FAPDF colorido/branco e ANP. CAPES monocromática exibida em branco via CSS no cartão escuro, sem alteração do PNG original. Fontes/arquivos e critérios em docs/PROJECT_FUNDING.md. Logos no canto direito do summary Conhecer o projeto, com alt/título localizados que diferenciam auxílio financeiro, bolsas e programa. Renderização em site/project-cards.js e site/styles.css; script de dados incluído apenas em Research via site/index.html e scripts/page_layout.py.

Build valida referências, duplicatas, naturezas, URLs de origem e PNG local com canal alpha; não foi alterado importador Lattes. Novos testes em tests/test_projects.py e regressões de navegador confirmam a correção, filtros, seis imagens carregadas, ausência de logo em projeto sem agência declarada e textos nos quatro idiomas. 135 testes Python, build --check e build aprovados. Auditoria completa das seis páginas em EN/PT/FR/ZH, teclado/toque e larguras 320–1920 sem erros. Conferidas capturas desktop/móvel dos logos sem caixas brancas, salvas fora do repositório. Somente prévia local; nenhum envio/publicação.


## Canais oficiais dos projetos — prévia local, 12/12/2026

O titular forneceu e autorizou três destinos HTTPS, conferidos pelas páginas públicas: INCT INOVALIGNO (https://inctinovaligno.org/), PRH-57 (https://prh57.unb.br/) e programa CAPES–BRAFITEC (https://www.gov.br/capes/pt-br/acesso-a-informacao/acoes-e-programas/bolsas/bolsas-e-auxilios-internacionais/encontre-aqui/paises/franca/programa-capes-brafitec). Não se apresenta a página geral da CAPES como website próprio do projeto local.

Links em content/projects.json. site/project-cards.js torna o título clicável e oferece Website oficial visível fora dos detalhes, com target=_blank e rel=noopener noreferrer, sem iframes ou scripts dos sites externos. Nome acessível inclui o título do projeto nos quatro idiomas. Fotos, resultados, equipe, financiadores e demais metadados preservados. Controles e navegação mantidos; site/styles.css acrescenta somente estilo dos canais e estado hover dos títulos.

136 testes Python, build --check e build completo aprovados. Regressões em tests/test_projects.py e tests/browser_navigation.cjs conferem destinos exatos, botões/títulos, abertura em nova aba e rótulos localizados. Prévia local apenas, sem envio/publicação.

Solicitação adicional de incluir o projeto de resíduos de poda/UrbanPruning com apoio FAPDF de R$ 450 mil e atuação como coordenador: identificados dois candidatos concluídos no XML, Rotas de valorização de resíduos lignocelulósicos do Distrito Federal em direção a uma bioeconomia circular (2021–2023) e Lignocellulosic Urban Waste for Biofuels Production (2020–2022). Ambos trazem o titular como responsável, mas não declaram financiador nessa exportação. Pergunta de identificação enviada ao titular; não presumido qual deles corresponde ao projeto informado. Nenhum valor financeiro ou novo projeto incorporado enquanto essa correspondência permanece pendente.


## Identidade oficial INCT INOVALIGNO — prévia local, 12/12/2026

A pedido do titular, obtido o logo do cabeçalho do website oficial https://inctinovaligno.org/ , arquivo https://inctinovaligno.org/wp-content/uploads/2026/11/INOVALIGNO-logo-header.png . PNG original 200×38, com alpha=0 no canto, copiado sem edição, recorte ou redesenho para site/assets/projects/inovaligno.png. A variante branca do rodapé foi consultada, mas não incorporada por o cartão usar fundo claro. Fotos Adobe Stock e demais marcas de parceiros/financiadores do site não foram copiadas nem geraram novas associações.

content/projects.json separa logo (src, alt em quatro idiomas e source) da marca CNPq em funding. site/project-cards.js mostra o logo acima do título, preservando nome completo, canais, papel e demais metadados. site/styles.css limita a marca a 200×40 no desktop e 180×36 no móvel, com proporções preservadas e fundo transparente. scripts/build.py valida caminho local, PNG com canal alpha, alt em quatro idiomas e origem HTTPS sem credenciais.

Novo teste em tests/test_projects.py valida origem, distinção identidade/fomento e rejeição de URLs inseguras; auditoria de navegador confere imagem decodificada e alt nos quatro idiomas. 137 testes Python, build --check e build completo aprovados. Prévia local apenas, sem push/deploy. Identificação do projeto UrbanPruning permanece pendente de resposta à pergunta anterior; não foi inferida por esta mudança de identidade.


## Home: ODS e wedding cake interativo — prévia local, 12/12/2026

O titular autorizou testar na Home, antes de Explore o portfólio, a sequência dos 17 ODS, disco compacto e abertura em Biosfera/Sociedade/Economia, com ODS 17 acima. Implementação vetorial própria, inspirada na sequência da apresentação examinada e com agrupamento conferido na fonte primária Stockholm Resilience Centre. Nenhuma apresentação, captura de tela, ilustração EPS ou animação externa foi copiada para o artefato.

Novo content/sdgs.json mantém nomes e 68 ícones em EN/PT/FR/ZH (Open SDG e TRT7 para PT), cores e camadas. scripts/sdg_diagram.py valida e gera fallback estático. site/sdg-cake.js implementa nove segundos sem loop, disparo ao entrar na tela, pausa/continuação, replay, interrupção por interação/teclado e redução de movimento. No móvel, os objetivos terminam em grade sob a estrutura. Seleção de camada/objetivo atualiza painel localizado e destino oficial ONU, sem sugerir vínculos pessoais. Interface e fontes em content/translations.json; estilos em site/styles.css.

Seção sustentável adicionada ao template site/index.html por placeholder e ao particionamento de scripts/page_layout.py, apenas na Home. Mantidas seis entradas de menu e páginas independentes. Fontes, créditos, limites do modelo, caminhos de origem e uso dos ícones documentados em docs/SDG_MODEL.md; drawer Fontes e modelo na interface. Três estados/fallback distinguem visão conceitual de indicadores: nenhum ODS é apresentado como contribuição pessoal comprovada e nenhuma ligação com projeto/publicação foi inferida.

Validação: 141 testes Python, sintaxe JavaScript e build --check aprovados. Novo tests/test_sdgs.py, propriedade de página em tests/test_page_layout.py e auditoria tests/browser_navigation.cjs cobrem conteúdo/camadas, arquivos, seleção, traduções, pausa/replay/interrupção, movimento reduzido e móvel. Auditoria completa das seis páginas em quatro idiomas e 320–1920 aprovada sem erros JS/assets. Capturas de grade, disco, estrutura aberta e celular conferidas fora do repositório. Nenhum XML, dado privado, importador, mapa ou catálogo acadêmico modificado. Publicação permanece pendente; servidor local mantido em loopback.


## Refinamento visual dos ODS — prévia local, 12/12/2026

Versão anterior preservada fora do repositório em C:\Users\edama\.codex\visualizations\2026\11\08\01a1baec-22a1-79a2-936f-37cd4912ab79\sdg-approved-v1-20261212-155726, com source/, dist/ e manifest.json de hashes. Essa cópia permite comparação e restauração seletiva; não deve substituir alterações posteriores indiscriminadamente.

A pedido do titular: superfícies próprias dos discos em tons de floresta, verde-azulado e sálvia; as cores originais em content/sdgs.json e os 68 ícones oficiais permanecem intactos. Removida a dessaturação CSS dos ícones. Espessura geométrica de 18 para 18,9 unidades (+5%) e paredes internas posteriores sombreadas, além das faces externas. Cores e dimensões continuam sem significado quantitativo.

Tipografia ampliada nos controles, filtros, explicações, fontes e rótulos do desenho. Ícones maiores, posições mais espaçadas e grade móvel de quatro colunas. Rótulos de camadas mantêm pelo menos 15 px físicos no celular; Economia sobe sobre o disco para não ocupar o furo estreito. Lista expansível com os 17 nomes completos, traduzidos, oferece leitura textual e seleção por teclado; sem JavaScript conserva links oficiais. Estado selecionado e idioma preservados.

Arquivos funcionais: scripts/sdg_diagram.py, site/sdg-cake.js, site/styles.css e content/translations.json. Regressões em tests/test_sdgs.py e tests/browser_navigation.cjs. 143 testes Python, build --check, build e auditoria Chrome das seis páginas aprovados, incluindo EN/PT/FR/ZH, teclado/toque e larguras 320–1920. Capturas conferidas em desktop e celular, fora do repositório. Apenas prévia local; nenhum envio ou publicação.


## Caixinhas ODS e espaçamento — prévia local, 12/12/2026

Por solicitação do titular, caixinhas do diagrama recebem tratamento visual verde via CSS (grayscale e composição de luminosidade sobre fundo verde), sem modificar os 68 PNGs ou as cores catalogadas. A seleção mostra o PNG original, sem filtro, no painel informativo, trocando idioma e destino juntamente com a seleção. Selecionar camada ou Todos oculta o ícone individual. O tratamento do diagrama é adaptação visual, não nova iconografia oficial.

Diagrama ampliado de 600 para 680 unidades de altura, com mais distância entre Sociedade e Biosfera e entre as oito caixinhas de Sociedade. Posições estáticas e animadas, proporções móveis e eixo ajustados conjuntamente. Mantidos animação, controle de movimento, teclado, títulos e quatro idiomas. Arquivos: scripts/sdg_diagram.py, site/sdg-cake.js, site/styles.css e tests/browser_navigation.cjs. 143 testes Python e build --check aprovados; auditoria de navegador e capturas registradas na entrega. Nenhuma publicação.


## Proposta de associações ODS — 12/12/2026

Preparada docs/SDG_CONTRIBUTIONS_REVIEW.md com evidências dos catálogos públicos e contextualização nas metas oficiais ONU. Quatro candidatos centrais (7, 9, 12, 13) e quatro específicos (4, 6, 11, 17); os nove restantes sem destaque proposto. Todas as associações e textos pendentes de confirmação; nenhuma ativação no site, inferência de impacto medido ou publicação. Revisão apenas documental, sem mudança funcional ou bibliográfica.


## Página ODS independente e quatro destaques — prévia local, 12/12/2026

O titular confirmou destaque colorido somente para os ODS 7 (energia), 9 (inovação), 12 (consumo e produção responsáveis) e 13 (ação climática). Seleção editorial em content/sdg_highlights.json, validada no build e aplicada no HTML estático; cores oficiais permanecem desde a grade inicial até o estado aberto, também com movimento reduzido e sem JavaScript. Os outros 13 ficam verdes. O ícone selecionado no painel continua na cor original em todos os objetivos. Não se presume aprovação dos ODS 4, 6, 11, 17 nem dos textos/vínculos específicos propostos em SDG_CONTRIBUTIONS_REVIEW.md; painéis de evidências permanecem para etapa posterior.

A pedido posterior do titular, a experiência foi retirada da Home e movida integralmente para sustainability.html, com entrada SDGs/ODS/ODD/可持续发展目标 após Tools. Home mantém apenas hero/nuvem e diretório anterior, sem bloco ODS, sem novos cartões e sem scripts/dados ODS. Sete páginas geradas por scripts/page_layout.py; preservados conteúdo, animação, seletores, idioma entre páginas, canonical e sitemap. site/page-navigation.js redireciona o antigo #sustainable-development para o novo destino. Template, testes de propriedade de seções/scripts e navegação foram atualizados. Prévia local apenas; nenhuma publicação.

Validação: 144 testes Python, build --check e build aprovados. Auditoria de navegador cobre sete páginas, quatro idiomas, grade colorida, teclado/toque, redirecionamentos e larguras 320–1920. Fontes acadêmicas e importadores preservados.


## Ícone da aba do navegador — 12/12/2026

Favicon usa o mesmo SVG do símbolo do cabeçalho, sem letras EAS. Acrescentada versão por hash ao href do ícone no build para renovar o cache do navegador nas sete páginas; assets/favicon.svg também sincronizado com assets/eas.svg para referências antigas. Teste existente de layout verifica o href versionado. Apenas prévia local; nenhuma publicação.


## Nove ODS e revelação final; apresentação acadêmica — 12/12/2026

Titular confirmou adicionalmente ODS 4 (ensino na universidade pública), 5 (incentivo às mulheres em STEAM), 6 (pesquisa doutoral em sistemas de tratamento de água), 11 (poda e metabolismo urbano com valorização energética de resíduos) e 17 (parcerias acadêmicas e industriais). Esses fundamentos foram informados pelo titular; não foram inventados nomes de estudantes, projetos ou empresas. Catálogo sdg_highlights.json agora contém 4, 5, 6, 7, 9, 11, 12, 13, 17. Demais objetivos verdes. Afirmações de acesso universal, impacto medido ou detalhes de vínculos não foram acrescentadas ao painel.

Todas as caixinhas começam esverdeadas; as nove aprovadas assumem cores oficiais somente ao completar a animação, controladas por data-colors-revealed em sdg-cake.js e CSS. Replay reinicia verdes; pausa e mudança de idioma não antecipam a revelação. Interrupção por interação/teclado e redução de movimento apresentam diretamente a estrutura concluída, com cores. Sem JS, fallback aberto colorido. Legenda revista em quatro idiomas, testes atualizados para grade/disco verdes e revelação final.

Corrigida aboutLead EN/PT/FR/ZH e fallback do template: professor no Departamento de Engenharia Mecânica/UnB, docente e pesquisador do PCMEC (CAPES 7) e pesquisador do LEA, conforme solicitação do titular. Não alterados outros vínculos ou dados bibliográficos. Validação Python: 144 testes aprovados; build --check aprovado. Alterações somente locais; nenhuma publicação.


## Perfil: retorno à linha ascendente — 12/12/2026

A pedido do titular, removidos escadinha, bonequinho, saltos e amortecimento do perfil. Recuperado o comportamento leve da prévia career-final-125506: linha diagonal ascendente com quatro marcos e aparecimento CSS de 1,8 s; mantém replay, redução de movimento, tradução e fallback. Datas, logos, conteúdo acadêmico e CNPq atuais preservados. Mantidos prolongamentos antes/depois dos marcos. CSS específico da escada retirado; no celular, sequência vertical legível. Versão da escada guardada fora do repositório em C:\Users\edama\.codex\visualizations\2026\11\08\01a1baec-22a1-79a2-936f-37cd4912ab79\career-stair-preserved-1797105222059732400. Testes de cronologia/ativos e navegador adaptados à linha sem bonequinho. Apenas prévia local, sem publicação.


## Perfil: linha do tempo horizontal — 12/12/2026

Titular simplificou novamente: linha reta horizontal no desktop, quatro marcos alinhados em vez de trajetória ascendente. Datas, textos, logos e animação breve preservados; sequência adaptada em telas pequenas. Geometria M14 0 H986 e margens dos marcos sem desnível. Testes atualizados para alinhamento horizontal. Apenas prévia local, sem publicação.


## Painel ODS: explicação e contribuição — prévia local, 12/12/2026

A pedido do titular, removidos a instrução Selecione um objetivo ou uma camada e os cinco filtros de camadas. Painel alinhado ao topo e iniciado em ODS 6, mantendo Uma perspectiva de sistema, ícone original, título e link ONU. Seleção ocorre pelos 17 ícones ou índice de nomes; não apaga/diminui outros objetivos. Cada objetivo tem explicação própria, substituindo o texto genérico de sua camada.

Novo content/sdg_contributions.json mantém 17 explicações e nove parágrafos de contribuição EN/PT/FR/ZH, somente para 4, 5, 6, 7, 9, 11, 12, 13 e 17. Textos amplos baseados nas confirmações do titular e escopo dos catálogos: ensino na universidade pública, mulheres em STEAM, tratamento de água, bioenergia, modelagem, metabolismo urbano/poda, valorização de resíduos, avaliação climática e cooperação. Sem nomes de alunos, empresas, novos vínculos, resultados quantificados, promessas de desempenho ou ligações específicas inferidas. Os demais oito ODS exibem apenas explicação geral e nenhum texto pessoal.

Validação em scripts/sdg_diagram.py exige 17 IDs, paridade de quatro idiomas e correspondência exata entre contribuições e highlights aprovados. Build integra textos no bundle da página ODS; fallback estático mostra ODS 6 completo sem JavaScript. site/sdg-cake.js atualiza explicação/contribuição ao selecionar e trocar idioma, limpando o parágrafo quando não se aplica. Preservadas cores reveladas somente no estado final, replay, pausa, redução de movimento e página independente. site/styles.css alinha painel mais alto; nenhum mapa/importador alterado.

145 testes Python aprovados. Testes de navegador verificam ausência de controles removidos, nove contribuições em quatro línguas e explicação sem atribuição pessoal em objetivo não confirmado, além da navegação existente. Apenas prévia local; nenhuma publicação.


## Logos da Home — 12/12/2026

Conferido por SHA-256: assets/logo-lea.png é idêntico ao original Fotos/Logos/LEA_600dpi.png. O defeito branco era causado pelo polígono da máscara CSS, que atingia o símbolo colorido; restringida a máscara à área direita a partir de 47%, preservando o desenho original. Não alterados PNGs ou logos nas demais páginas. LEA ampliado de 70 para 112 px; PCMEC de 80 para 124 px, com variantes responsivas de 98 e 110 px e quebra de linha quando necessário.

Adicionado logo CNPq branco transparente já aprovado (assets/funders/cnpq-dark.png) junto ao texto da bolsa de produtividade PQ-2, substituindo o losango dessa linha. Mantidos os demais textos e vínculos; símbolo identifica a bolsa, sem inferir fomento aos projetos. Arquivos: site/index.html, site/styles.css e regressões em tests/browser_navigation.cjs. 145 testes Python, build --check e build aprovados; conferidas dimensões, imagens carregadas e captura desktop. Apenas prévia local, sem envio/publicação.


## Perfil sem faixa redundante — 12/12/2026

Removida do template a faixa academic-credentials com Duplo doutorado, CNPq PQ-2 e UnB/PCMEC/LEA, conforme solicitação do titular. Informações preservadas na apresentação e linha do tempo, sem exclusão de dados dos catálogos ou traduções. Links Lattes, ORCID, perfil institucional e CV mantidos logo após a biografia, sem reservar espaço do bloco removido. Apenas prévia local, sem publicação.


## Links acadêmicos no perfil — 12/12/2026

Incluídos Scopus e ResearchGate na faixa de links após a biografia, junto a Lattes/ORCID/perfil institucional. Scopus deriva da URL já validada em content/scopus.json (57195100508), sem duplicar métricas. ResearchGate https://www.researchgate.net/profile/Edgar-A-Silveira em content/profile.json, confirmado por nome, Departamento de Engenharia Mecânica/UnB e temas/publicações na página pública; também mencionado no perfil institucional LEA. Links HTTPS com noopener/noreferrer, sem scripts/widgets externos ou importação de métricas. Web of Science permanece pendente: não localizado URL pessoal inequívoco; não inventado ResearcherID. Apenas prévia local, sem publicação.


## Pesquisa: quatro temas visíveis, sem Venn — 12/12/2026

Titular solicitou retorno à apresentação limpa dos quatro painéis de temas, sem diagrama de Venn. Confirmada versão anterior em peer-review-four-135824/dist. Retirados do template círculos, painel de lentes e wrapper recolhível; quatro cartões ilustrados existentes aparecem diretamente sob Explore os temas de pesquisa, com suas descrições/tags aprovadas. Projetos específicos e sua posição seguinte preservados sem alterações. Script research-venn.js não é mais incluído/carregado; arquivo e traduções históricas preservados para não apagar trabalho. Mantida separação temas/projetos e quatro idiomas; testes de navegador substituem interação Venn por visibilidade, tradução e responsividade dos quatro cartões. Apenas prévia local, sem publicação.


## Publicação autorizada da versão revisada — 12/12/2026

O titular autorizou explicitamente enviar ao GitHub e disponibilizar no GitHub Pages todas as alterações locais revisadas. Esta decisão supera as pendências anteriores de publicação da reorganização multipágina e das interfaces em avaliação; não amplia autorização para novos dados acadêmicos, importações, ferramentas privadas ou vínculos não confirmados.

Escopo: sete páginas independentes, Home com nuvem de pesquisa e logos corrigidos, perfil com foto/linha do tempo horizontal e vínculos completos, quatro temas visíveis sem Venn, projetos/programas reais e marcas de fomento, publicações e revisão por pares com capas, rede de formação e filtros aprovados, mapas mundial/Brasil/Europa/França e marcas institucionais, ferramentas e página ODS própria. Nove ODS aprovados recebem cores no fim da animação, explicações próprias e contribuições gerais em quatro idiomas. Preservadas publicações, importadores e dados privados externos.

Revisão de envio: 272 arquivos-fonte, aproximadamente 30,62 MB antes deste registro; nenhum XML, ZIP, RAR, PDF de artigo, apresentação, planilha privada ou credencial identificado no conjunto. Histórico Git sem nomes de arquivos XML/ZIP/RAR/chaves. Quatro antigos registros temáticos public:false mantidos no fonte como conteúdo acadêmico já aprovado, omitidos do artefato; nenhuma colaboração não pública presente. Referências textuais a ecoinvent registram limites de uso das ferramentas, sem base de dados ou código de motores no repositório. Revisão de privacidade é inspeção e teste, não garantia absoluta de segurança.

Origem remota EdUnB/edunb.github.io, branch main, sem divergência local/remota antes do envio. API confirmou build_type=workflow (GitHub Actions), HTTPS obrigatório e PAGES_DEPLOY_ENABLED=true previamente autorizado. Nenhuma configuração remota alterada nesta preparação. A publicação usa somente dist/ gerado por Actions; o repositório público também contém os fontes revisados do site, sem código dos motores científicos. Importação Lattes e atualização Scopus não foram executadas neste release.

Validação local: 145 testes Python, build --check e build aprovados. Auditoria completa de navegador sobre o estado funcional final aprovada nas sete páginas em EN/PT/FR/ZH, teclado/toque, mapas/filtros e telas 320–1920, sem erros JavaScript/assets. Envio e resultado do deploy serão conferidos no GitHub Actions e no endereço público.
