# Histórico de versões

## Marca pessoal no cabeçalho local — 11/12/2026

- O titular aprovou a versão 04A para o cabeçalho das seis páginas. O círculo dourado sem letras e a base verde aparecem sobre fundo claro à esquerda do nome completo.
- O símbolo está em `site/assets/eas.svg`. A versão com as iniciais EAS ficou reservada para usos maiores. O favicon permanece inalterado. A aprovação cobre a aplicação local e a publicação continua pendente.

## Publicação autorizada — 11/12/2026

- Titular autorizou publicar a versão local revisada: ferramentas BioPot-Gas, FeedClass e PruneLCA, cabeçalho com nome completo e rede temática de orientações concluídas.
- 98 testes Python, build e auditoria de navegação em quatro idiomas aprovados; arquivos restritos e padrões de credenciais conferidos antes do envio. Motores, bases licenciadas e XMLs não incorporados.
- Mantida publicação pelo GitHub Actions com HTTPS; sem alterações nas configurações de segurança nesta etapa.

## PruneLCA — prévia local (11/12/2026)

- Acrescentado PruneLCA à seção Ferramentas Científicas, com logo original, link https://prunelca.onrender.com/ e textos em EN/PT/FR/ZH.
- Descrição distingue o escopo público com fatores informados ou de referência do ambiente local Brightway/ecoinvent. Autores, instituições e publicações permanecem sujeitos a confirmação.
- Somente a imagem da marca foi copiada; nenhum motor, base licenciada ou documento privado incorporado.
- 98 testes, build e auditoria de navegação aprovados (320–1920 px, quatro idiomas, teclado e toque). Destino respondeu HTTP 200. Sem publicação.

## Assinatura tipográfica do cabeçalho — prévia local (11/12/2026)

- Removido E.A.S do cabeçalho; nome completo Edgar Amaral Silveira com Professor · Portfólio científico e equivalentes EN/FR/ZH.
- Preservadas cores e fontes; responsividade ajustada. 98 testes e build aprovados. Sem publicação.


## Ferramentas Científicas — prévia local (11/12/2026)

- Criada seção com BioPot-Gas e FeedClass, logos existentes, descrições em quatro idiomas, status, limitações e botões para aplicativos externos no Render.
- Catálogo content/tools.json com estrutura para autores/funções, laboratório, universidade, programa e publicações verificadas; associações ainda vazias, sem dados inventados.
- Motores mantidos fora do site e do repositório. Nenhum upload de dados ou cópia de código das calculadoras.
- 98 testes, build e auditoria de navegador aprovados. Ambos os destinos do Render responderam HTTP 200. Sem publicação.


## Publicação das premiações concluída (07/12/2026)

- Seção publicada com aprovação expressa em https://edunb.github.io/#awards, commit 78c5992 e workflow 47832362061 concluído com sucesso.
- Release restrito às premiações: 90 testes, build e auditoria de navegação; confirmação visual no site público. Rede de orientações continua somente local.


## Prêmios e Reconhecimentos — prévia local (07/12/2026)

- Incluídos oito reconhecimentos com nomes dos estudantes e atribuições confirmados pelo titular. Prix Alumni individual e prêmio de 2017 distinguido como coautoria durante o doutorado.
- Catálogo content/awards.json, validação no build, cartões com detalhes acessíveis e entrada no menu Atividades; quatro idiomas e identidade visual preservados.
- Anos do Lattes mantidos. Sem títulos de trabalhos, funções de orientação ou links não confirmados.
- 94 testes e build --check aprovados; auditoria ampliada para a nova seção. Prévia local, sem publicação e sem alteração do CV resumido.


## Rede de pesquisadores — prévia local (24/11/2026)

- Rede temática complementar para orientações concluídas, com 13 trabalhos de pós-graduação e opções separadas para 12 ICs e 18 projetos finais.
- Seleção destaca pesquisadores com temas em comum; painel preserva títulos originais e oferece destinos institucionais previamente verificados. Links ausentes não são inventados.
- Vocabulário em content/ e derivação no build a partir de títulos aprovados; nenhuma alteração em dados acadêmicos, importador, mapas ou catálogo de publicações.
- Arraste, movimento/pausa, teclado, redução de movimento e interface em quatro idiomas. Testes de evidência temática e isolamento de registros pendentes incluídos.
- 91 testes Python e build --check aprovados; auditoria ampliada para a nova rede, idiomas, teclado e sequência arraste/toque.
- Desenvolvimento somente local, sem envio ao GitHub ou deploy. Plataforma de motores adiada conforme solicitado.


## Publicação autorizada no GitHub Pages (24/11/2026)

- Publicação expressamente autorizada pelo titular em https://edunb.github.io/.
- Habilitado deploy via variável PAGES_DEPLOY_ENABLED e GitHub Actions, servindo somente dist/.
- 87 testes e build --check aprovados; HTTP 200 e alternância dos quatro idiomas verificados. Sem PDFs de artigos ou XMLs no envio.
- Execução inicial: https://github.com/EdUnB/edunb.github.io/actions/runs/45449877328.


## Primeiro envio dos arquivos ao GitHub (24/11/2026)

- Enviados 74 arquivos revisados ao repositório público EdUnB/edunb.github.io, commit inicial `ac86a57`, com identidade noreply. XMLs, arquivos privados e dist/ excluídos.
- CI remoto aprovado: [execução inicial](https://github.com/EdUnB/edunb.github.io/actions/runs/45446783226), validação/build concluídos e job Publish to GitHub Pages ignorado. Validação local: 87 testes e build --check aprovados.
- Incidente: o GitHub ativou o fluxo nativo pages-build-deployment a partir da raiz de main, independentemente da trava do workflow do projeto. A publicação terminou antes do cancelamento. O site foi imediatamente retirado do ar por Unpublish site; a origem foi alterada para GitHub Actions. Verificação posterior do endereço público retornou HTTP 404.
- A variável PAGES_DEPLOY_ENABLED permanece ausente e não houve autorização para publicação definitiva. Dependabot abriu propostas de atualização, sem merge automático.
- Nenhuma alteração na interface ou nos catálogos acadêmicos nesta etapa.


## Preparação organizada do GitHub (24/11/2026)

- Criado repositório remoto público vazio EdUnB/edunb.github.io e configurados squash merge, organização da documentação e permissões restritas de Actions. Pages desativado; nenhum arquivo enviado.
- Inicializado Git local sem commits, com origin HTTPS e identidade de commit sem e-mail inferido.
- Atualizados README e guias, preservado README anterior; incluídos CODEOWNERS, templates de Issues/PRs, Dependabot e padronização de linhas.
- Deploy e upload Pages bloqueados por padrão até autorização e variável explícita. Acrescentados testes dessa trava e das exclusões de dados privados.
- Validação: 87 testes, build e cinco YAMLs aprovados; seleção simulada de 74 arquivos sem envio. Conteúdo e identidade visual preservados; CI remoto e publicação ainda pendentes.


## Protótipo de cartão em Projects (16/11/2026)

- Experimentado novo formato no tema de biomassa florestal e urbana: diagrama, etiquetas e detalhes de questão/foco científico.
- Preservados os outros três cartões e a natureza de temas de pesquisa; sem papéis, financiamentos, datas ou resultados inventados.
- 85 testes Python e build aprovados; auditoria ampliada para detalhes nativos, teclado/toque e quatro idiomas. Prévia local somente.


## Projetos após áreas de pesquisa (16/11/2026)

- Movida a seção Projects para depois de Research Areas e antes de Graduate Supervision; menu alinhado e numeração 03/04 corrigida nos quatro idiomas.
- Conteúdo, âncoras e funcionalidades preservados; auditoria verifica a ordem. Sem publicação.


## Lista compacta de publicações (16/11/2026)

- Exibidos inicialmente quatro artigos, com botões para ver todos e mostrar menos nos quatro idiomas.
- Preservados catálogo, totais, DOI, busca e filtros; busca/filtros recolhem a lista e tradução preserva expansão.
- 85 testes Python e build aprovados; auditoria ampliada para teclado, busca e toque. Prévia local somente.


## Orientação principal na graduação confirmada (16/11/2026)

- Registrado `role: supervisor` nas 12 ICs e 18 projetos finais incluídos, por confirmação do titular. Correção editorial a preservar em atualizações do Lattes.
- Mantidos os demais dados e registros reservados; sem publicação.


## Terminologia de IC e projeto final (16/11/2026)

- Graduação passou a nomear a seção; categorias identificadas como Iniciação Científica e Projeto Final de Graduação (TCC), com equivalência nos quatro idiomas.
- Preservados os 30 registros e sua classificação; ajustados rótulos e botões. Prévia local somente.


## Graduação incorporada à versão local principal (16/11/2026)

- Atendida a reiteração do titular: incluídos 12 ICs e 18 TCCs concluídos no catálogo principal, com listas compactas e filtros.
- Preservadas as 27 orientações de pós-graduação e os campos ausentes sinalizados. Dois TCCs em andamento continuam reservados.
- 85 testes Python e build aprovados; sem publicação remota.


## Graduação: iniciação científica e TCC (16/11/2026)

- Preparado bloco independente com listas IC/TCC, filtros próprios, indicadores e expansão de quatro itens, nos quatro idiomas.
- Conferidos 12 ICs e 18 TCCs concluídos; candidatos permanecem fora do repositório, disponíveis em prévia editorial local para aprovação. Dois TCCs em andamento reservados.
- Preservados títulos, dados ausentes e registros distintos com títulos semelhantes; sem alterações no catálogo aprovado ou importadores.
- Acrescentados testes de extração e aprovação e auditoria de graduação em desktop/celular. 85 testes Python e build aprovados. Corrigida restauração assíncrona da origem do mapa identificada na auditoria. Sem publicação.


## Selos de mestrado e doutorado (16/11/2026)

- Mestrado identificado em verde-petróleo e doutorado em azul; fundo suave nas concluídas e contorno nas orientações em andamento.
- Mantidos rótulos completos traduzidos, filtros, listas compactas e dados acadêmicos.
- 83 testes Python e build aprovados; auditoria visual e funcional ampliada às quatro combinações nos quatro idiomas. Prévia local somente.


## Orientações em listas compactas (16/11/2026)

- Exibidas inicialmente até quatro concluídas e quatro em andamento, com botões independentes para ver todas e mostrar menos.
- Mantidos totais, filtros e dados; controles acessíveis nos quatro idiomas, com estado preservado na tradução e recolhido após filtros.
- 83 testes Python e build aprovados; auditoria de navegador ampliada para expansão, teclado e filtros. Sem publicação.


## Limpeza dos cartões de pesquisa (16/11/2026)

- Removidos os quatro ícones pequenos antigos, preservando os novos diagramas e o conteúdo. Build validado; prévia local atualizada, sem publicação.


## Diagramas conceituais em Research Areas (16/11/2026)

- Substituídas barras decorativas por quatro ilustrações SVG de conversão de biomassa, H₂, modelagem e ciclo ambiental.
- Preservados cartões, textos e paleta; interação discreta com suporte a movimento reduzido, sem dependências novas.
- 83 testes Python e build aprovados; conferência visual e responsiva no navegador. Sem publicação.


## Zoom e rolagem no mapa mundial (16/11/2026)

- Acrescentados controles de zoom até 8×, percentual, restauração, arraste e barras horizontal/vertical no mapa mundial.
- Seleção de país aproxima a região, facilitando visualizar Taiwan; teclado, toque e quatro idiomas contemplados.
- Mantidos mapas individuais e dados acadêmicos; auditoria ampliada para zoom, limites, enquadramento e deslocamento real. 83 testes Python e build aprovados. Prévia local, sem publicação.


## BRAFITEC brasileiro em dourado (16/11/2026)

- Destacados Brasília/UnB, Itajubá/UNIFEI e Salvador/UFBA, conforme proposta institucional já conferida e seleção autorizada.
- Preservadas coautorias e relações anteriores; não acrescentados novos pesquisadores ou afirmações de atividade atual.
- Acrescentado teste de separação institucional/coautoria e conferência da cor real dos pontos no Chrome. 83 testes Python e build aprovados; prévia local somente.


## Bordeaux e legenda contextual BRAFITEC (16/11/2026)

- Posicionado Arts et Métiers/ENSAM em Bordeaux, conforme confirmação do titular, com marcador dourado.
- Legenda BRAFITEC restrita às abas Brasil e França; oculta no mapa mundial, independentemente do país selecionado.
- Atualizados testes de localização e auditoria nos quatro idiomas; preservados participantes, registros e histórico. Prévia local somente.


## Pontos simplificados e cooperação BRAFITEC (16/11/2026)

- Retirados números e linhas conectoras; pontos fixos, pequenos e com nomes por hover/foco/seleção.
- Dourado para BRAFITEC e verde para os demais vínculos, com legenda e identificação textual.
- Incluídos ISAT, Mines Nancy e ENSAM com participantes documentados na proposta de 2023; ENSAM disponível no painel sem ponto até confirmação do campus.
- Corrigida a seleção territorial que também afetava indevidamente os marcadores e seus nomes acessíveis.
- 82 testes Python e build aprovados; auditoria Chrome ampliada para números, conectores, cores por classe, participantes, campus pendente e seleção individual. Sem publicação.


## Coautorias aprovadas nos mapas (16/11/2026)

- Incluídos 23 registros com instituições, coautores e artigos DOI em Brasil, França, Portugal, Taiwan e Finlândia; preservados quatro vínculos anteriores.
- Aplicadas as exclusões do titular e mantida a distinção entre coautoria, formação e parceria institucional histórica.
- Separados os pontos de Nancy e Épinal, com linhas para marcadores próximos e nomes por foco/seleção no mapa brasileiro.
- Acrescentados quatro testes de seleção editorial, referências, vínculos históricos e afiliações múltiplas; 79 testes e auditoria Chrome aprovados. Prévia local, sem publicação.


## França e La Réunion — mapas de cooperação (16/11/2026)

- Acrescentada aba França com metrópole e quadro de La Réunion, filtros territoriais, cidades e instituições.
- Preservados os mapas existentes, identidade visual e catálogo aprovado; nenhuma parceria nova cadastrada.
- Incluídas traduções EN/PT/FR/ZH, interação por teclado/toque e quatro testes de geometria/validação.
- 75 testes Python, build e auditoria Chrome responsiva aprovados. Levantamento de vínculos mantido fora do repositório para revisão; sem publicação.


## Coleta coordenada e conector Scopus (16/11/2026)

- Criada entrada única de coleta e revisão privada, com descoberta da fonte Lattes por data da exportação e preservação de revisões editoriais. Sem alteração nos importadores existentes.
- Preparado conector oficial Scopus para totais e séries anuais, sem dependência de CSV, com paginação, conferência de cobertura, segredos em cabeçalhos e retenção do snapshot em falhas.
- Credencial real ainda não configurada; integração validada somente com respostas sintéticas. Execução local preparou propostas Lattes sem aplicar mudanças aos catálogos.
- Registrado fluxo permanente de atualização; perfil, cooperações, traduções e publicação mantêm revisão e aprovação.


## Indicadores Scopus datados (16/11/2026)

- Incluídos documentos, citações, documentos citantes e índice H com fonte e data da observação de 15/11/2026. Perfil confirmado por ID e ORCID.
- Conteúdo separado do Lattes; interface nos quatro idiomas e estrutura de gráficos/tabelas preparada para séries anuais verificadas. Nenhuma série foi estimada.
- Acrescentados seis testes específicos e verificações de navegador. A consulta atual exige login; atualização automática e gráficos reais aguardam exportação/acesso autorizado. Sem publicação.


## CV no idioma do visitante (15/11/2026)

- Ativada na prévia local a seleção de cinco artigos aprovada pelo titular, incluindo revisão 4E de SAF em RSER.
- Link do CV na seção Sobre acompanha EN/PT/FR/ZH e preferência persistida. Impressão/saída PDF usa o idioma do documento selecionado.
- Citações abreviadas como primeiro autor e et al., preservando títulos originais, DOI e metadados dos catálogos.
- Testes de navegador acrescentados para as quatro rotas do CV, cinco artigos e estilos de impressão; 50 testes Python aprovados. Sem publicação.


## Arquitetura do CV acadêmico resumido (15/11/2026)

- Preparada a geração do CV EN/PT/FR/ZH a partir dos mesmos catálogos revisados do site, sem leitura de XML ou alteração nos importadores.
- Configuração editorial separada, seleção bibliográfica estável, indicadores calculados, projeção de campos públicos e documentos HTML A4 com impressão/saída PDF pelo navegador.
- Prévia editorial externa ao repositório; documentos e link públicos bloqueados enquanto o CV estiver em rascunho. Conteúdo final e seleção de artigos aguardam aprovação.
- Acrescentados dez testes de sincronização, privacidade, referências e aprovação.


## Atualização de scripts e dados no navegador (15/11/2026)

- URLs de todos os scripts e catálogos gerados recebem hash de conteúdo no build, como já ocorria com CSS. Isso evita reutilizar código bilíngue antigo com o seletor de quatro idiomas.
- Acrescentado teste de regressão para os arquivos versionados.


## Francês e chinês simplificado (15/11/2026)

- Seletor EN / PT / FR / 中文 com bandeiras SVG, nomes acessíveis e preferência persistente. Inglês continua como idioma inicial.
- Traduzidas 288 entradas por novo idioma e conteúdos de projetos, orientações e cooperações; títulos bibliográficos e acadêmicos originais preservados.
- Renderizadores e validação ampliados aos quatro idiomas, incluindo nomes de países, filtros, rótulos acessíveis e rede de pesquisa.
- Ajustados cabeçalho, fontes CJK e quebras de linha, preservando cores e identidade visual.
- 39 testes Python e auditoria de navegador aprovados, com responsividade entre 320 e 1920 pixels. Sem publicação; revisão editorial das novas traduções ainda recomendada.


## Bandeiras no seletor de idioma (15/11/2026)

- Adicionadas bandeiras SVG decorativas aos idiomas ativos EN e PT, mantendo códigos, nomes acessíveis e funcionamento. FR e chinês ainda aguardam tradução e não foram ativados.


## Rede como visualização única (15/11/2026)

- Retirada a alternância com o diagrama original a pedido do titular. Mantido apenas o rótulo Rede de pesquisa / Research network, sem botão redundante. O diagrama anterior permanece no código como fallback sem JavaScript.


## Temas científicos e carbono na rede (15/11/2026)

- Revisados os cinco temas centrais e conceitos secundários com base no catálogo e em artigos locais: destaque para torrefação, HTC, cinética, otimização, SAF, ACV e análise exergética/4E.
- Incluídos por aprovação do titular contabilidade e pegada de carbono, quantificação de emissões e créditos de carbono/CBIOs, em EN/PT.
- Posições dos conceitos ajustadas e testes de tradução e presença dos novos termos acrescentados. Catálogos acadêmicos e funcionalidades das demais seções preservados.


## Flutuação e arraste da rede (15/11/2026)

- Movimento suave com molas, resposta dos vizinhos, arraste por mouse e toque e arestas/palavras-chave acompanhando os temas.
- Pausar/retomar, restauração de posições, movimento por setas e respeito à redução de movimento. Animação suspensa fora da tela, em aba oculta e na visualização original.
- Auditoria ampliada e aprovada com gestos reais de mouse e toque, pausa e rastreamento de conexões, além da revisão EN/PT e responsividade.


## Protótipo interativo de temas de pesquisa (15/11/2026)

- Rede conceitual na apresentação inicial com cinco temas, expansão de palavras-chave por mouse, foco e toque, seleção persistente, redefinição e Escape.
- Textos EN/PT, botões acessíveis, anúncio da seleção e respeito à redução de movimento. Diagrama original preservado, com alternância na própria página e fallback sem JavaScript.
- Sem novas dependências ou alterações em catálogos, importadores e mapas. Relações apenas conceituais, sem vínculos bibliográficos inferidos.
- Auditoria de navegador ampliada para a rede e executada com foco de página habilitado no Chrome headless, incluindo toque e larguras de 320 a 1920 pixels.


- Revisão visual: restauradas as três linhas originais de afiliação e bolsa; os três logos ficam juntos em uma fileira abaixo.

## Ajustes da apresentação inicial (15/11/2026)

- Monograma atualizado para E.A.S e retirada a linha institucional acima do título, a pedido do titular.
- Espaçamentos superiores redistribuídos para reduzir o vazio deixado pela linha removida, mantendo conteúdo e identidade visual.

## Teste de assinaturas institucionais (15/11/2026)

- Retirado o fundo branco de LEA e PCMEC; letras apresentadas em branco por máscara CSS, mantendo os arquivos originais e os símbolos coloridos.
- Logos fornecidos da UnB, LEA e PCMEC incluídos em tamanho limitado junto às afiliações da apresentação inicial. Nome da universidade por extenso em EN/PT.
- CSS gerado com identificador de versão para atualização do estilo no navegador.

## Retrato na apresentação (15/11/2026)

- Incluída a foto pessoal fornecida pelo titular na seção About / Sobre, ao lado da apresentação no computador e acima do texto em telas menores.

## V2.7 — Revisão de navegação e acessibilidade (15/11/2026)

- Orientações e Atuação Editorial reunidas no grupo Atuação Acadêmica do menu EN/PT.
- Busca bibliográfica por título, autor, periódico e DOI, combinada com filtros de categoria e ano, contagem de resultados e limpeza dos filtros.
- Correções de foco e Escape, adaptação do cabeçalho, contraste de textos auxiliares e traduções do diagrama e das etiquetas de pesquisa.
- Filtro de área das orientações disponível somente quando há associações cadastradas.
- Auditoria de navegação repetível em Chrome e Edge, com teclado, toque e larguras entre 320 e 1920 pixels.

## Orientações em andamento aprovadas (15/11/2026)

- Incluídos cinco mestrados e nove doutorados, com nomes, papéis e resumos temáticos EN/PT aprovados pelo titular.
- Mantidas as 13 orientações concluídas e os respectivos links institucionais.

## Consolidação das orientações concluídas (15/11/2026)

- Incorporados oito trabalhos confirmados pelo titular, totalizando 12 mestrados e um doutorado.
- Incluídos sete links adicionais da UnB, totalizando 12 páginas institucionais.
- Preservado o registro de coorientação de Genilson Maia Corrêa na UFLA, com link ainda pendente.

## V2.6 — Consolidação do catálogo bibliográfico (14/11/2026)

- Incorporados 45 artigos aprovados do Lattes, totalizando 50 publicações.
- Preservados integralmente os cinco registros anteriores, incluindo o ano bibliográfico 2022 do DOI 10.1016/j.energy.2021.122208.
- Mantidos em revisão os dois registros de 2027. O artigo de 2017 sem DOI permanece no catálogo.

## V2.5 — Atuação editorial e repositório institucional (08/11/2026)

- Comparação incremental de exportações Lattes, com revisão de artigos, orientações e vínculos editoriais.
- Consulta à UnB por OAI-PMH para conferência de teses e dissertações, com cache e classificação de evidências.
- Seção bilíngue de atuação editorial e revisão por pares, com catálogo separado e acesso contextual pelo site.

## V2.4 — Orientações acadêmicas (08/11/2026)

- Seção bilíngue no menu, com filtros, indicadores calculados, orientações concluídas e em andamento, atividades de graduação e linhas de pesquisa.
- Extração privada de orientações a partir do Lattes, com revisão de duplicidades, mudanças de situação e preservação de correções editoriais.
- Catálogo público separado, restrito a registros aprovados, com referências opcionais a áreas, projetos e publicações.

## V2.3 — Cooperações, internacionalização e revisão bilíngue (08/11/2026)

- Escopo e situação dos vínculos passaram a ser validados separadamente. Negociações ficam fora do artefato público. Foram preservados os quatro vínculos existentes.
- Seleção sincronizada de países e cidades no atlas, com cartões expansíveis por instituição e suporte a teclado, toque e seletores nativos.
- Revisão de rótulos acessíveis, textos de navegação e categorias bibliográficas em inglês e português.
- Validação dos detalhes opcionais e testes de regressão para negociações, campos bilíngues e artefato público.

## V2.1 — Arquitetura profissional (07/11/2026)
- Visual da V2 preservado como referência.
- Conteúdo editável em JSON independente do design.
- Projetos, cooperações e publicações renderizados dos dados.
- Perfil, traduções e SEO preparados para revisão centralizada.
- Importação de artigos do Lattes XML/ZIP, com modo prévia e preservação de edições.
- Testes unitários, validação editorial e fluxo GitHub Actions → GitHub Pages.
- Documentação de instalação Windows, privacidade e instruções permanentes de Projeto ChatGPT.

## V2 — Protótipo de mapas e currículo
- Mapas clicáveis do mundo e Brasil, EN/PT e importação inicial de publicações.

## V1 — Conceito e identidade visual
- Seções institucionais e acadêmicas; design acadêmico moderno bilíngue.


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


## Prévia local — Montpellier e projeto EcoPAL em La Réunion — 12 de dezembro de 2026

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
