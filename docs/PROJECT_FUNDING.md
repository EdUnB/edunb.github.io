# Fomento dos projetos

## Critério editorial

Use somente os financiadores declarados na seção FINANCIADORES-DO-PROJETO do XML privado revisado, ou confirmação explícita do titular. Não propague a bolsa de produtividade CNPq para os projetos e não trate instituição de vínculo como financiadora. Campo ausente não comprova ausência de financiamento. Valores financeiros não foram incorporados.

Na conferência de 12/12/2026, o titular autorizou usar primeiro o que está declarado no XML. CAPES no BRAFITEC é identidade de apoio ao programa explicitamente confirmado, não um campo de financiador presente nessa exportação.

| Projeto | Agência | Natureza da informação |
|---|---|---|
| Bio-hidrogênio e amônia verde | FAPDF | Auxílio financeiro no XML |
| Nitrogênio reativo | FAPDF | Auxílio financeiro no XML |
| Biomassa amazônica | CNPq | Auxílio financeiro no XML |
| INCT INOVALIGNO | CNPq | Auxílio financeiro nas duas frentes do XML, exibido uma vez |
| PRH-57 | ANP | Bolsas no XML |
| CAPES–BRAFITEC | CAPES | Apoio ao programa confirmado pelo titular |

Demais projetos permanecem sem logo até evidência adicional. Nenhuma associação empresarial, parceria ou resultado científico é inferido do fomento.

## Modelagem e atualização

content/projects.json guarda funding como referências id/nature; content/project_funders.json guarda os nomes e as marcas locais, separados dos projetos. Naturezas: financial-support, scholarships e programme-support, com rótulos acessíveis EN/PT/FR/ZH. O build valida IDs, duplicatas, imagens PNG com canal alpha e fontes HTTPS; o bundle de marcas é carregado somente na página Research.

A atualização de projetos/fomento é assistida e revisada; esta etapa não cria um importador automático de projetos. Nunca substitua a correção editorial de amazon-biomass: o titular confirmou pesquisador participante, apesar do indicador de responsável do XML.

## Logos e proveniência

Todos os seis PNGs utilizados têm alpha real (cantos transparentes conferidos), sem caixas desenhadas por CSS e sem remoção automática de fundo.

- CAPES: [identidade oficial](https://www.gov.br/capes/pt-br/centrais-de-conteudo/logomarca), [PNG original](https://www.gov.br/capes/pt-br/centrais-de-conteudo/logo-original-fundo-claro-png.png/@@download/image). No cartão escuro, a marca monocromática é exibida em branco via filtro CSS; o arquivo permanece intacto e transparente. Não foi usado selo comemorativo.
- CNPq: [identidade oficial](https://www.gov.br/cnpq/pt-br/canais_atendimento/identidade-visual/dentidade-visual), arquivos CNPq_v2017_rgb.png e CNPq_v2017_rgb_neg.png. Variantes oficiais colorida e negativa, sem assinatura ministerial ou governamental adicional.
- FAPDF: [manual e logos oficiais](https://www.fap.df.gov.br/manual-da-marca-logos-fapdf), [pasta pública indicada pela agência](https://drive.google.com/drive/folders/1ql0kG7xBLorM28pLTSsc3Rk0Cr9CxRxE). Arquivos Reduzida_Original_FAPDF.png (1iGDskg6dyfM6auPNtWfg9pqqDaTQ0_kY) e Reduzida_Branca_FAPDF - Copia.png (1tWECLzhxIjeC2pZaxb9jRLPDCwUj8ygk). Variantes oficiais colorida e branca; sem redesenho ou mudança das letras.
- ANP: [PNG disponibilizado por órgão federal](https://www.gov.br/observatorio/pt-br/assuntos/noticias/anp0912.png/@@download/image). O logo PRH-57, também consultado no pacote oficial da ANP, não foi confundido com a marca da financiadora nem incorporado nesta etapa.

Marcas dispostas na extremidade direita da linha Conhecer o projeto, preservando as proporções, com fundos transparentes e alt que distingue auxílio financeiro, bolsas e apoio a programa. Uso local de avaliação; publicação continua sujeita à autorização existente e às orientações das identidades oficiais.
