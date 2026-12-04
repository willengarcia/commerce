# Auditoria UX/UI, conversão, acessibilidade e frontend — PLATUN

**Data:** 4 de dezembro de 2026 · **Site:** https://platun.techskill.dev.br · **Código analisado:** `main`, revisão `31acc624`.

**Status:** diagnóstico para aprovação. Nenhuma correção foi aplicada ao código-fonte. Não foram criados clientes, avaliações, pedidos ou pagamentos em produção. Este relatório não certifica conformidade WCAG, segurança de pagamentos ou qualidade material das joias.

## 1. Resumo executivo

A PLATUN apresenta produtos e preços, mas ainda oferece pouca orientação para transformar interesse em decisão de compra. A principal fragilidade não é a falta de funcionalidades: é a sequência da jornada. O visitante recebe um texto extenso de privacidade antes de conhecer a marca; encontra um anel sem informação suficiente sobre ajuste, entrega e garantia; e descobre a exigência de login somente depois de tentar adicionar ao carrinho. No checkout mobile observado localmente, a confirmação aparece antes do resumo financeiro.

A linguagem visual predominante é a de um catálogo genérico: branco/cinza, azul vivo nos preços e botões e fotos grandes. Azul-marinho e ciano aparecem sobretudo na privacidade, sem formar uma identidade consistente nas etapas comerciais. As imagens em uso dão contexto ao produto, mas uma única imagem observada no anel não resolve dúvidas sobre escala, acabamento, parte interna e tamanho. Isso não comprova baixa qualidade do produto; comprova insuficiência de informação na interface analisada.

**Não foi comprovado nenhum P0.** Não houve teste de conclusão de compra real, portanto esta conclusão não equivale a afirmar que todo o fluxo transacional funciona. Há seis problemas P1 que merecem preceder refinamentos estéticos: continuidade do login, informação comercial, tamanho do anel, primeira visita dominada pelo consentimento, revisão do pedido antes da confirmação e contraste insuficiente.

Prioridade recomendada: esclarecer a decisão de compra e remover fricções comprovadas; depois consolidar componentes, conteúdo e semântica. Não recomendo começar por um redesenho total, programa de pontos, novos canais, chatbot, efeitos ou personalização.

Todos os efeitos sobre conversão neste relatório são **hipóteses fundamentadas**, não percentuais de ganho medidos. O diagnóstico descreve fatos observados e separa a provável consequência comercial.

## 2. Método, escopo e limites

### Execução realizada

- Navegação real em Chromium via **Playwright 1.65.1**, com capturas de viewport e página completa. A ferramenta Frontend Design e um servidor MCP dedicado a Chrome DevTools/Playwright não estavam disponíveis nesta sessão; foi usado o Playwright instalado no projeto e **Chrome DevTools Protocol** para instrumentação de rede, CPU e performance.
- **45 combinações públicas**: nove páginas/estados nas cinco resoluções solicitadas. **35 combinações privadas locais**: sete páginas nas mesmas resoluções. Total: **80 combinações principais**, além de menus, zoom, erros de cadastro, estados vazios, tema escuro e reflow a 320 CSS px.
- Em produção, requisições diferentes de GET/HEAD/OPTIONS foram bloqueadas. Recusa de análise foi salva somente no navegador de auditoria. Nenhuma mensagem de WhatsApp foi enviada.
- Cópia isolada do frontend compilada e executada em `localhost:3127`, com API fictícia somente leitura em `127.0.0.1:3196`. Build com webpack concluído; essa opção foi necessária porque o Turbopack recusou o vínculo das dependências fora da pasta isolada. Nenhuma configuração original foi alterada.
- Cliente, endereço, carrinho, pedidos e avaliação locais são fictícios. A sessão local foi preparada para inspecionar telas autenticadas; **não é um teste de autenticação real**. O anel local é representativo, não uma consulta ao estoque de produção.
- axe-core **4.10.3**, inspeção do DOM, foco por Tab/Escape, clique na busca e no zoom, comparação com componentes e estilos.
- Duas rodadas de performance; a primeira, durante a compilação, foi descartada dos resultados apresentados. A segunda foi feita após a compilação, em host compartilhado. Não é benchmark de aparelho físico.

### O que não foi validado

Conclusão de compra, frete calculado real, entrega, aprovação de cartão, PIX real, credenciais e recuperação real de senha; conteúdo de pedidos de clientes; campanhas reais do Instagram; Safari/iOS, navegador interno do Instagram e TalkBack/VoiceOver/NVDA. Não houve entrevistas ou experimento A/B. A política foi examinada como conteúdo e experiência, não como parecer jurídico.

O backend indicado em `.env.example` respondeu 404 nas consultas públicas exploratórias. Isso **não foi classificado como falha do backend da loja publicada**, que serviu as páginas normalmente; o exemplo pode estar desatualizado. Por isso, as telas privadas usaram fixtures locais.

### Convenções

**P0:** impede a jornada essencial sem alternativa ou envolve dano grave comprovado. **P1:** barreira relevante de decisão, continuidade ou acessibilidade. **P2:** melhoria importante de clareza, eficiência ou robustez. **P3:** refinamento visual/técnico de menor urgência.

**Comprovado — produção:** reproduzido no site publicado. **Comprovado — local/código:** reproduzido com dados fictícios e/ou identificado diretamente no código; não significa ocorrência em todos os clientes. **Hipótese:** depende de pesquisa, dados comerciais ou confirmação de contrato.

Complexidade: **B** = ajuste localizado; **M** = vários componentes/estados ou revisão de conteúdo; **A** = depende de produto/backend/regra existente. Não são estimativas contratuais de prazo.

## 3. Notas por categoria

Notas heurísticas, não métricas de analytics. Escala: 0 = inviável na amostra; 5 = utilizável com fricções relevantes; 10 = sem problemas materiais observados no escopo. Não há média geral para mascarar diferenças de cobertura.

| Categoria | Nota / 10 | Fundamentação e confiança |
|---|---:|---|
| Primeiros cinco segundos e proposta de valor | 4 | Consentimento domina a chegada; a home não explica a marca. Alta confiança visual; percepção precisa de usuários. |
| Confiança e informações comerciais | 4 | Contatos existem, mas entrega/troca/garantia não aparecem no percurso analisado. Alta na amostra. |
| Apresentação e decisão sobre o produto | 5 | Fotos e preço visíveis; falta ajuste do anel e contexto comercial. Alta para produto 1. |
| Encontrabilidade, catálogo e pesquisa | 6 | Busca por Enter e categorias funcionaram; lupa não envia e categoria continua intitulada “Produtos”. Alta. |
| Hierarquia, tipografia e identidade visual | 5 | CTA e títulos competem; tratamento da marca varia por breakpoint. Avaliação profissional, parcialmente subjetiva. |
| Responsividade | 7 | Sem overflow nas 80 combinações; problemas de prioridade e primeira dobra permanecem. Alta no Chromium. |
| Acessibilidade | 5 | Foco contido nos diálogos testados; contraste, nomes e alternativas textuais têm falhas. Parcial, sem leitor de tela real. |
| Carrinho e checkout | 4 | Login interrompe; confirmação antecede resumo no mobile; custo/prazo de entrega não ficam claros. Confiança local/código. |
| Conta, pedidos e pós-compra | 5 | Histórico legível, mas linguagem interna, pouca orientação e estados vazios sem próximo passo. Confiança local. |
| Performance | 6 | LCP de laboratório geralmente baixo, mas variação no produto e interação do menu acima de 200 ms. Confiança limitada. |
| SEO e compartilhamento | 4 | Metadescrição técnica em produção, home sem H1 e ausência de canonical nas páginas coletadas. Alta. |
| Reutilização e preparação visual para SaaS | 6 | Componentes compartilhados existem; decisões de marca/cores/estados ainda espalhadas. Confiança de código. |

## 4. Jornada de quem chega pelo Instagram

Simulação de intenção: “Vi um anel no anúncio, quero saber se combina comigo, se serve, quanto custa entregue e se posso confiar”. Não foi fornecido anúncio; não foi possível verificar correspondência entre promessa do criativo e landing page.

| Etapa | O que aconteceu / o que aparece | Avaliação como consumidor | Risco de abandono — hipótese |
|---|---|---|---|
| Chegada à home | Popup de privacidade quase ocupa 360 × 800; imagem comercial fica obscurecida. | Preciso decidir sobre rastreamento antes de entender a loja. | Saída antes de explorar. |
| Após fechar o popup | Fotos grandes, nome PLATUN, preços; sem frase de posicionamento ou explicação imediata sobre prata 925. | Vejo o produto, mas não o motivo para confiar nesta marca. | Comparação apenas por preço. |
| Exploração | No mobile, busca abre menu; Enter pesquisa “anel”. Categoria Anel retornou produtos. | Consigo encontrar peças, mas comparação inicial é lenta em coluna única. | Menor descoberta de variedade. |
| Produto 1 | Nome longo, uma imagem principal, promoção, estoque e descrição curta; CTA abaixo da dobra mobile. | A foto desperta interesse; ainda não sei a numeração nem o custo/prazo entregue. | Adiamento para perguntar no WhatsApp ou procurar outra loja. |
| Carrinho | Visitante não autenticado é direcionado ao login ao adicionar, reproduzido localmente. | O botão prometia adicionar; pede uma etapa não anunciada. | Abandono no cadastro. |
| Cadastro | Nome completo, CPF, e-mail, telefone e senha obrigatórios; regras de alguns campos só aparecem após erro. | Há trabalho antes de conhecer o custo final da compra. | Erros e receio de fornecer dados. Não se recomenda remover campos sem revisar contratos. |
| Checkout local | Endereço, “Confirmar pedido”, depois resumo no mobile. Não informa claramente a etapa seguinte de pagamento. | Posso confirmar antes de revisar o total e não sei se já estou pagando. | Hesitação ou clique equivocado. |
| Pós-compra local | Status técnico, pedido por número e lista simples; avaliações usam “Produto #1”. | Consigo abrir o pedido, mas faltam nomes e próximos passos úteis. | Mais contatos de suporte; menor retorno. |

Contatos de telefone, WhatsApp, e-mail e endereço estavam presentes no rodapé público. Isso ajuda a rastreabilidade percebida, mas não demonstra por si só qualidade, garantia ou segurança do serviço. O link de privacidade informa TechSkill e CNPJ; a relação operacional entre TechSkill e PLATUN poderia ser explicada de forma mais direta.

## 5. Cobertura e responsividade

| Página/estado | Ambiente | Resoluções capturadas | Observação principal |
|---|---|---|---|
| Homepage | Produção | Todas as cinco | Sem H1/proposta de valor; cards com texto pequeno sobre imagens. |
| Catálogo `/search` | Produção | Todas | Coluna única inicial no mobile; três modos de exibição. |
| Categoria `/search/category/1` | Produção | Todas | Filtra Anel, mas H1 permanece “Produtos”. |
| Pesquisa `q=anel` | Produção | Todas | Resultados e paginação; contador usa quantidade da página. |
| Pesquisa vazia | Produção | Todas | Mensagem e “Limpar filtros”; recuperação existe, mas é repetida. |
| Produto `/product/1` | Produção | Todas | CTA abaixo da primeira tela em mobile/tablet; sem tamanho de anel. |
| Login e cadastro | Produção | Todas | Forms legíveis; mensagens de validação testadas adicionalmente no local. |
| Privacidade | Produção | Todas | Única política institucional acessível pelo rodapé; texto contém pendências editoriais. |
| Carrinho | Local | Todas | Modal aberto, sem foto/alteração de quantidade; remoção e esvaziamento. |
| Checkout | Local | Todas | Confirmação anterior ao resumo no mobile. |
| Área do cliente | Local | Todas | “Status ATIVO” e foco visual principal em endereços. |
| Histórico e detalhe do pedido | Local | Todas | Status técnico; ausência de datas no histórico observado. |
| Minhas avaliações | Local | Todas | “Produto #1”; semântica das estrelas inadequada. |
| Cadastro de endereço | Local | Todas | Formulário longo; não foram enviados dados. |

Área do cliente, checkout, pedidos e avaliações em produção redirecionaram ao login, como esperado sem sessão. `/cart` abriu a experiência pública de carrinho. Recuperação de senha foi acessada, sem envio. A inexistência de links de troca/garantia/entrega **não prova que essas políticas não existam em outro canal**.

| Viewport | Achado específico | CTA “Adicionar ao carrinho” no produto 1, início Y |
|---|---|---:|
| 360 × 800 | Consentimento ocupa praticamente toda a tela; link de política requer rolar o popup. | 805,5 px: fora da primeira dobra |
| 390 × 844 | Só o início do botão aparece; título ocupa três linhas; WhatsApp sobrepõe parte da descrição. | 835,5 px: quase todo fora |
| 768 × 1024 | Nome PLATUN some do cabeçalho; produto ainda fica em coluna única. | 1088,8 px: fora |
| 1366 × 768 | CTA visível; título de 48 px ocupa quatro linhas na coluna lateral. | 641,5 px: visível |
| 1920 × 1080 | Layout usa mais espaço, mas a foto domina a home; oferta institucional continua ausente. | 570,8 px: visível |

Não houve overflow horizontal do documento nas 80 combinações. Carrosséis têm rolagem horizontal intencional. Home, produto e cadastro também não apresentaram overflow a 320 CSS px. Isso não substitui testes de zoom nativo 200%/400%, espaçamento de texto e navegador interno do Instagram.

Veja a [matriz de screenshots](ux-ui-audit-assets/SCREENSHOTS.md) para as cinco resoluções de cada página.

## 6. Problemas priorizados

### P0 — crítico

**Nenhum comprovado no escopo executado.** Falhas transacionais reais não foram provocadas nem descartadas por esta auditoria.

### P1-01 — Login interrompe a intenção de adicionar e não preserva o retorno

- **Evidência:** CTA público diz “Adicionar ao carrinho”. Clique na cópia local sem sessão levou a `/login`. Código redireciona antes de adicionar; login bem-sucedido aponta para `/account`, não para o produto/carrinho. A segunda parte foi verificada por leitura, sem login real.
- **Arquivos:** `components/cart/add-to-cart.tsx`, `components/cart/actions.ts:27`, `app/(account)/actions.ts:43`, `components/account/login-form.tsx`.
- **Impacto UX:** expectativa quebrada e perda de contexto. **CRO:** provável abandono entre interesse e cadastro; magnitude desconhecida.
- **Correção proposta:** respeitando a autenticação atual, informar a exigência antes do clique e preservar destino/intenção com retorno validado. Não criar carrinho de visitante nem mudar autenticação sem aprovação específica. Se o retorno exigir mudança de fluxo, separar essa decisão da melhoria de texto.
- **Complexidade:** B para aviso; M para continuidade, sujeita à aprovação de fluxo.
- **Aceitação:** visitante sabe que precisa entrar; após autenticação retoma o contexto correto; não duplica item, não aceita destino externo e não executa adição silenciosa sem uma intenção clara.
- **Base:** comprovado local/código; consequência comercial hipotética. [Captura](ux-ui-audit-assets/local-add-login-390.png).

### P1-02 — Informações decisivas de entrega, troca e garantia não são encontráveis

- **Evidência:** produto e rodapé públicos não mostram custo/prazo de entrega, resumo de troca/garantia ou links específicos. Checkout local exibe “Total” sem decompor frete ou informar quando ele será definido.
- **Arquivos:** `components/product/product-description.tsx`, `components/layout/footer.tsx`, `app/(checkout)/checkout/page.tsx`, `components/cart/modal.tsx`; páginas CMS em `app/[page]/page.tsx`.
- **Impacto UX:** não é possível avaliar custo entregue nem proteção pós-compra. **CRO:** hesitação e migração ao atendimento antes de comprar.
- **Correção:** apresentar políticas reais aprovadas, links consistentes e informar claramente o que o total inclui. Mostrar prazo/custo somente se houver fonte confiável no contrato atual; se indisponíveis, comunicar a limitação e o canal de consulta. Não inventar frete grátis, garantia vitalícia ou certificado.
- **Complexidade:** M; A se faltar suporte de entrega no backend. Conteúdo depende da operação.
- **Aceitação:** produto e checkout respondem “quanto pagarei, quando receberei e como resolver um problema”; links funcionam no mobile/teclado; total é consistente com o backend.
- **Base:** ausência comprovada nas telas; políticas fora do site não verificadas. [Rodapé e produto](ux-ui-audit-assets/prod-product-390-full.png), [checkout](ux-ui-audit-assets/local-checkout-390.png).

### P1-03 — Anel sem numeração, condição de ajuste ou guia de medidas

- **Evidência:** produto 1 informa zircônia de 10 mm e dimensões externas, mas não numeração do aro, caráter ajustável ou forma de escolher tamanho. Descrição e especificações foram abertas.
- **Arquivos:** `components/product/product-description.tsx`, `lib/api/types.ts`, `lib/api/products.ts`; `components/product/variant-selector.tsx` não resolve esse contrato de produto por si só.
- **Impacto UX:** dimensão da pedra pode ser confundida com tamanho do anel. **CRO:** insegurança para comprar e potencial troca posterior.
- **Correção:** primeiro confirmar o SKU e a informação comercial. Exibir tamanho único/ajustável ou numeração real e guia curto. Variantes só devem ser propostas se estoque/contrato suportarem; não acrescentar seletor fictício.
- **Complexidade:** B/M para conteúdo existente; A para variantes inexistentes.
- **Aceitação:** antes de adicionar, fica claro qual tamanho será recebido e como medi-lo; nenhuma opção sem vínculo com estoque.
- **Base:** comprovado no anel analisado, não extrapolado a todo o catálogo. [Especificações abertas](ux-ui-audit-assets/prod-product-expanded-390.png).

### P1-04 — Popup de consentimento domina a primeira visita

- **Evidência:** em 360 × 800, texto e três ações ocupam quase toda a altura; a política fica no final do scroll interno. Em 390 × 844, a loja permanece quase integralmente encoberta. O X recusa e as escolhas têm destaque semelhante; isso deve ser preservado.
- **Arquivo:** `components/privacy/consent-provider.tsx`.
- **Impacto UX:** custo de leitura elevado antes da proposta de valor. **CRO:** hipótese de saída precoce do tráfego frio do Instagram.
- **Correção:** manter popup, X que recusa e equivalência entre aceitar/recusar, conforme requisito já estabelecido. Redigir primeiro nível mais curto, com detalhes completos em preferências/política; não antecipar coleta nem manipular escolhas.
- **Complexidade:** M, com revisão de conteúdo.
- **Aceitação:** em 360 × 800, título, explicação essencial, aceitar, recusar e fechar ficam acessíveis sem rolagem; teclado e persistência preservados. Validar compreensão com usuários, não apenas altura.
- **Base:** tamanho comprovado; impacto em abandono ainda hipótese. [360](ux-ui-audit-assets/prod-consent-360.png), [390](ux-ui-audit-assets/prod-consent-390.png).

### P1-05 — Checkout pede confirmação antes da revisão financeira no mobile

- **Evidência:** endereço e “Confirmar pedido” precedem resumo/total na ordem visual e do DOM. Texto não esclarece que pagamento ocorrerá na próxima etapa. Nenhuma confirmação foi executada.
- **Arquivos:** `app/(checkout)/checkout/page.tsx:18`, `components/checkout/checkout-form.tsx:71`, `app/(checkout)/checkout/actions.ts`.
- **Impacto UX:** revisão ocorre depois do ponto de decisão; “confirmar” é ambíguo. **CRO:** hesitação e erro percebido.
- **Correção:** ordenar endereço → resumo/custos → ação; explicar a etapa seguinte com texto compatível com o fluxo real. Disponibilizar caminho claro de edição/retorno sem mudar criação de pedido ou pagamento.
- **Complexidade:** M de composição/layout.
- **Aceitação:** em mobile, total revisável precede a confirmação; mesmo ordenamento lógico para leitor de tela; texto distingue criar pedido de pagar; clique único e contratos preservados.
- **Base:** comprovado local/código. [Mobile](ux-ui-audit-assets/local-checkout-390.png), [desktop](ux-ui-audit-assets/local-checkout-1366.png).

### P1-06 — Contraste insuficiente em conteúdos visíveis

- **Evidência axe + cores computadas:** rodapé `#737373` em `#0a0a0a`: **4,17:1** em 12 px; avaliações no escuro `#737373` em `#171717`: **3,78:1** em 14 px; link azul `#155dfc` em `#171717`: **3,41:1** em 14 px. A referência AA para esses textos é 4,5:1. No modal de carrinho local, quantidade apresentou **4,46:1** com o fundo translúcido observado, resultado dependente do fundo.
- **Arquivos:** `components/layout/footer.tsx`, `components/reviews/reviews-panel.tsx`, `components/cart/modal.tsx`, `app/globals.css`.
- **Impacto UX:** leitura prejudicada, especialmente em brilho baixo/visão reduzida. **CRO:** menor compreensão; não há ganho percentual estimado.
- **Correção:** tokens de texto/link por superfície e modo, validando o fundo final, inclusive transparências.
- **Complexidade:** B/M.
- **Aceitação:** contraste ≥4,5:1 para texto normal e ≥3:1 para texto grande; revisar hover/foco/erro e tema escuro. Não arredondar 4,46 para aprovação.
- **Base:** comprovado na amostra; não é uma auditoria de todas as combinações. [Tema escuro](ux-ui-audit-assets/prod-product-dark-390.png), [dados axe](ux-ui-audit-assets/accessibility.json).

### P2-07 — Nomes e semântica acessível incompletos

- **Evidência:** menu mobile tem `role="dialog"` sem nome acessível; axe sinalizou `aria-dialog-name`. Na avaliação fictícia, `<p aria-label="4 de 5 estrelas">` foi sinalizado por uso de atributo proibido no papel implícito. Ícones do menu têm nomes em inglês. Navegações do catálogo não se distinguem completamente por nome; isso é um alerta de boas práticas, não automaticamente uma falha AA.
- **Arquivos:** `components/layout/navbar/mobile-menu.tsx:96`, `components/reviews/reviews-panel.tsx`, `components/layout/navbar/index.tsx`, `components/product/gallery.tsx`.
- **Impacto UX:** contexto e nota podem não ser anunciados corretamente. **CRO:** atrito para usuários de tecnologia assistiva.
- **Correção:** título associado ao diálogo, texto acessível para estrelas e nomes em português. Nomear landmarks quando necessário.
- **Complexidade:** B.
- **Aceitação:** axe sem esses erros, menu anunciado por propósito, nota “4 de 5” acessível, navegação validada com leitor de tela. Escape devolve foco ao gatilho — comportamento já observado e a preservar.
- **Base:** produção e fixture/código; [dados públicos](ux-ui-audit-assets/accessibility.json), [privados](ux-ui-audit-assets/extra.json).

### P2-08 — Preços em formato inconsistente com o mercado brasileiro

- **Evidência:** produção exibiu `R$109.90 BRL` mesmo no contexto Playwright `pt-BR`; a cópia local exibiu `R$ 109,90 BRL`. `Price` usa `Intl.NumberFormat(undefined)` e suprime aviso de hidratação.
- **Arquivo:** `components/price.tsx:15`.
- **Impacto UX:** mistura de convenções, redundância e ocupação nos cards. **CRO:** pequena perda de clareza/confiança, sobretudo na comparação.
- **Correção:** locale explícito por loja/mercado; PLATUN em `pt-BR`. Mostrar `R$ 109,90`; manter moeda acessível e usar sigla visível só quando necessária. Não modificar valor numérico.
- **Complexidade:** B, com verificação dos consumidores do componente.
- **Aceitação:** mesmo preço no SSR e cliente, browsers pt-BR/en-US, catálogo/produto/carrinho/checkout; sem mudança de cálculo e sem depender de `suppressHydrationWarning` para esconder divergência.
- **Base:** comprovado. [Produto público](ux-ui-audit-assets/prod-product-390.png), [checkout local](ux-ui-audit-assets/local-checkout-390.png).

### P2-09 — Hierarquia do produto posterga a ação principal e sofre sobreposição

- **Evidência:** coordenadas do CTA na seção 5; título grande e imagem consomem a primeira tela. WhatsApp flutuante cobre parte da descrição em 390 px. Estar abaixo da dobra não é, isoladamente, defeito universal; aqui há oportunidade de melhorar prioridade.
- **Arquivos:** `components/product/product-description.tsx:69`, `components/product/gallery.tsx`, `app/(store)/product/[id]/page.tsx`, `components/whatsapp-button.tsx`.
- **Impacto UX:** compra exige mais rolagem, com ajuda flutuante competindo com conteúdo. **CRO:** hipótese de menor descoberta do CTA.
- **Correção:** ajustar proporção/espaçamento/título; incluir informação essencial junto à ação. Avaliar CTA persistente somente se teste justificar e sem cobrir conteúdo. Reservar área para WhatsApp ou reposicioná-lo no contexto comercial.
- **Complexidade:** M.
- **Aceitação:** produto, preço e próxima ação ficam claros na primeira tela nas dimensões prioritárias; nenhum elemento fixo cobre texto, foco ou CTA; textos longos continuam íntegros.
- **Base:** geometria comprovada, solução exige teste. [390](ux-ui-audit-assets/prod-product-390.png), [768](ux-ui-audit-assets/prod-product-768.png).

### P2-10 — Home não estabelece proposta de valor nem percurso de descoberta

- **Evidência:** inicia diretamente com três produtos; carrossel repete os mesmos primeiros itens. Não há H1 ou mensagem sobre o que diferencia a PLATUN; catálogo completo é encontrado depois ou pelo menu.
- **Arquivos:** `app/(store)/page.tsx`, `components/grid/three-items.tsx`, `components/carousel.tsx`.
- **Impacto UX:** catálogo comunica mercadoria, mas pouco sobre marca, ocasião e compromisso. **CRO:** hipótese de disputa apenas por preço e menor confiança no tráfego frio.
- **Correção:** uma apresentação curta e factual de prata 925/posicionamento, CTA de exploração e atalhos de categorias existentes. Não adicionar banner de promessas não comprovadas nem carrosséis extras.
- **Complexidade:** M, com direção de conteúdo/fotografia.
- **Aceitação:** usuário em teste de cinco segundos identifica marca, produto e próximo passo; H1 significativo; categorias alcançáveis em até duas ações; evitar repetição imediata dos mesmos destaques.
- **Base:** estrutura comprovada; percepção de valor é hipótese. [Home desktop](ux-ui-audit-assets/prod-home-1366.png).

### P2-11 — Lupa da busca parece ação, mas não envia

- **Evidência:** preencher “anel” e clicar na lupa desktop manteve `/search`; pressionar Enter levou a `/search?q=anel`. Ícone está em uma `div`, não em botão. Campo depende do placeholder para identificação visível.
- **Arquivo:** `components/layout/navbar/search.tsx`.
- **Impacto UX:** controle aparente não responde. **CRO:** interrupção da busca por quem toca/clica no ícone.
- **Correção:** submit real com nome acessível e label associado; preservar query, categoria e marca. No mobile, considerar foco no campo quando a intenção é buscar, sem abrir automaticamente teclado em outras entradas do menu.
- **Complexidade:** B.
- **Aceitação:** clique, Enter e teclado enviam a mesma busca; foco visível; label não desaparece como única identificação ao digitar.
- **Base:** comprovado em produção. [Log de interações](ux-ui-audit-assets/interactions.json).

### P2-12 — Carrossel automático sem pausa persistente

- **Evidência:** relacionados avançaram de `scrollLeft 0 → 310 → 619` em duas esperas de cinco segundos. Nenhum botão de pausar. Pausa por hover/foco/toque é temporária; depois da interação volta a avançar. `prefers-reduced-motion: reduce` manteve `0 → 0 → 0` e deve ser preservado.
- **Arquivo:** `components/product/related-products-carousel.tsx:9` e `:42`.
- **Impacto UX:** dificulta leitura/comparação e controle do conteúdo. **CRO:** distração de quem já está avaliando um produto.
- **Correção:** preferir navegação manual; se autoplay continuar, oferecer pausa persistente acessível, conforme WCAG 2.2.2. Preservar todos os relacionados, conforme requisito existente; não voltar a limitar em seis.
- **Complexidade:** B.
- **Aceitação:** usuário consegue parar e manter parado enquanto lê fora do carrossel; teclado e redução de movimento funcionam; todos os itens continuam alcançáveis.
- **Base:** comprovado; [medições](ux-ui-audit-assets/extra.json).

### P2-13 — Alternativa textual da foto do produto é nome de arquivo

- **Evidência:** imagem principal do produto 1 tem `alt="1001453661.png"`; o catálogo usa nome de produto. Adaptador da galeria utiliza `nomeArquivo`.
- **Arquivos:** `lib/api/products.ts:102`, `components/product/gallery.tsx`, `components/product/image-zoom.tsx`.
- **Impacto UX:** foto não transmite informação equivalente ao leitor de tela. **CRO:** decisão menos informada para esse público.
- **Correção:** descrição editorial real da imagem, com fallback útil para nome do produto e vista, sem inventar detalhes; distinguir imagens quando houver múltiplas.
- **Complexidade:** B/M, dependendo da origem dos metadados.
- **Aceitação:** nenhuma foto comercial recebe nome de arquivo como alternativa; vistas identificadas; zoom conserva alternativa; logos decorativos com `alt=""` não são tratados como erro automaticamente.
- **Base:** comprovado. [DOM coletado](ux-ui-audit-assets/prod-results.json).

### P2-14 — SEO e compartilhamento carregam conteúdo técnico e sinais incompletos

- **Evidência:** description/og:description da home: “Loja virtual integrada ao backend Java Spring Boot.” Home sem H1; canonical não encontrado nos metadados coletados. Login/cadastro herdam `index, follow`; carrinho possui `noindex`. Sitemap e robots responderam 200 e apontam corretamente para o domínio PLATUN.
- **Arquivos:** `app/(store)/page.tsx:5`, `components/layout/app-shell.tsx`, `app/(store)/search/page.tsx`, `app/(store)/product/[id]/page.tsx`, layouts de conta, `app/sitemap.ts`.
- **Impacto UX:** snippets falam de tecnologia e não da joalheria. **CRO:** menor adequação percebida ao compartilhar/pesquisar; impacto em ranking não medido.
- **Correção:** metadados comerciais factuais e por página, H1 da home, estratégia de canonical para produto/categoria e variantes de query; revisar indexação de telas utilitárias sem remover autenticação. Não aplicar canonical de produto a todo o site.
- **Complexidade:** M.
- **Aceitação:** título/description coerentes, previews verificados, URL canônica correta por tipo, indexação intencional. Product JSON-LD existente mantém preço/disponibilidade reais; não inventar avaliações agregadas.
- **Base:** comprovado. [Metadados](ux-ui-audit-assets/prod-results.json), [robots](ux-ui-audit-assets/robots.txt), [sitemap](ux-ui-audit-assets/sitemap.xml).

### P2-15 — Catálogo pouco orientado à comparação e títulos pouco específicos

- **Evidência:** coluna única é padrão mobile; três ícones de layout recebem espaço destacado. Categoria Anel mantém H1 “Produtos”. Busca usa `products.length` para “Exibindo 10 resultados” mesmo em contexto paginado, sem declarar que é a página atual.
- **Arquivos:** `components/layout/product-view-switcher.tsx`, `components/layout/product-grid-items.tsx`, `app/(store)/search/page.tsx`, `app/(store)/search/category/[id]/page.tsx`.
- **Impacto UX:** mais rolagem e interpretação do contexto. **CRO:** hipótese de menor descoberta de produtos adequados ao orçamento.
- **Correção:** título contextual, contagem inequívoca usando metadados já disponíveis e testar grade compacta como padrão mobile. Priorizar filtros existentes; não ordenar somente a página atual nem criar filtros sem suporte do backend.
- **Complexidade:** B/M.
- **Aceitação:** nome da categoria e total/intervalo claros; mudar visualização mantém filtros; escolha do padrão validada com tarefas de comparação, sem pressupor que duas colunas sempre convertem mais.
- **Base:** implementação comprovada; preferência de densidade é hipótese. [Catálogo](ux-ui-audit-assets/prod-catalog-390.png), [categoria](ux-ui-audit-assets/prod-category-390.png).

### P2-16 — Carrinho apresenta poucas pistas do produto e forte ação destrutiva

- **Evidência local:** nome/SKU/quantidade sem foto; não há edição de quantidade; “Esvaziar carrinho” ocupa toda a largura acima de “Finalizar pedido”. Código de limpeza não oferece confirmação ou desfazer. Não foi clicado.
- **Arquivos:** `components/cart/modal.tsx`, `components/cart/delete-item-button.tsx`, `components/cart/actions.ts`.
- **Impacto UX:** conferência mais difícil e recuperação limitada. **CRO:** potencial erro/abandono, não medido.
- **Correção:** reduzir destaque de esvaziar e proteger a ação com confirmação ou recuperação compatível. Trazer imagem somente se disponível sem N+1 desnecessário. Quantidade editável depende do contrato atual; não inventar endpoint.
- **Complexidade:** B para hierarquia; M/A para dados/edição.
- **Aceitação:** ação principal inequívoca; esvaziamento intencional; item reconhecível; erros de remoção anunciados; preços e estoque permanecem autoridade do backend.
- **Base:** local/código. [Carrinho](ux-ui-audit-assets/local-cart-390.png). O botão remover de 24 × 24 px atende a dimensão mínima básica de 2.5.8; 44 × 44 px seria melhoria de conforto, não prova de falha AA.

### P2-17 — Pós-compra e estados vazios orientam pouco

- **Evidência local:** conta mostra “Status ATIVO”; pedido usa “AGUARDANDO PAGAMENTO”; histórico sem data; avaliações usam “Produto #1”; vazio de pedidos/avaliações não tem CTA de recuperação. Não havia prova social publicada no produto 1 em produção.
- **Arquivos:** `app/(account)/account/page.tsx`, `app/(account)/account/orders/page.tsx`, `app/(account)/account/orders/[id]/page.tsx`, `components/reviews/reviews-panel.tsx`, `components/reviews/product-reviews.tsx`.
- **Impacto UX:** exige interpretar linguagem interna e lembrar IDs. **CRO/fidelização:** maior esforço para voltar, avaliar e entender status.
- **Correção:** tradução de status sem alterar enum, próximos passos factuais, produto por nome quando disponível e ações úteis nos vazios. Mostrar datas/prazos apenas se o backend fornecer. Convidar avaliações reais de compras elegíveis; não criar depoimentos ou contadores fictícios.
- **Complexidade:** M; algumas informações dependem de dados existentes.
- **Aceitação:** consumidor reconhece item e próxima ação sem código/ID; vazio leva ao catálogo ou pedidos elegíveis; avaliações públicas mantêm moderação e veracidade.
- **Base:** local e ausência de avaliação apenas no produto amostrado. [Conta](ux-ui-audit-assets/local-account-390.png), [pedidos](ux-ui-audit-assets/local-orders-360.png), [avaliações](ux-ui-audit-assets/local-reviews-390.png).

### P2-18 — Cadastro descobre regras tarde e não conduz ao erro

- **Evidência local:** formulário vazio gera cinco mensagens; foco permanece no botão “Criar conta”. Nome exige duas palavras, senha mínimo de oito caracteres; instruções aparecem depois da validação. Há `aria-invalid`/`aria-describedby`, que devem ser preservados.
- **Arquivos:** `components/account/register-form.tsx`, `lib/validation/customer.ts`, `components/account/submit-button.tsx`.
- **Impacto UX:** repetição de tentativas e localização manual do problema. **CRO:** provável fricção no momento já obrigatório de cadastro.
- **Correção:** ajuda curta antes de errar, foco no primeiro campo inválido ou resumo acessível, formatos de telefone/CPF claros. Explicar finalidade de dados usando conteúdo aprovado. Não remover requisitos nem alterar validação de negócio nesta fase.
- **Complexidade:** B/M.
- **Aceitação:** regras visíveis, erro ligado ao campo, foco/ anúncio previsíveis, valores digitados preservados, teclado adequado no mobile. Testar com leitor de tela antes de concluir conformidade.
- **Base:** comprovado local. [Erros](ux-ui-audit-assets/local-register-errors-390.png).

### P2-19 — Política publicada expõe texto de revisão interna

- **Evidência produção:** política contém “A descrição completa das bases legais, dos fornecedores, dos prazos de guarda e dos canais relativos às operações da loja deve ser revisada pelo controlador” e diz que condições do Vercel Analytics devem ser avaliadas nessa revisão.
- **Arquivo:** `app/(store)/privacy-policy/page.tsx`.
- **Impacto UX:** documento parece incompleto e não responde integralmente à dúvida do cliente. **CRO:** possível perda de credibilidade.
- **Correção:** responsável pela operação deve finalizar informações reais; substituir orientações internas por conteúdo aprovado. Explicar PLATUN/TechSkill sem ambiguidade. Não declarar conformidade jurídica automaticamente nem apagar ressalvas sem resolver a informação.
- **Complexidade:** B técnica / M de governança de conteúdo.
- **Aceitação:** não há instruções dirigidas à equipe na página final; canais/dados/fornecedores aprovados e consistentes com a operação.
- **Base:** texto comprovado; revisão jurídica fora deste escopo. [Página](ux-ui-audit-assets/prod-privacy-390-full.png).

### P2-20 — Unidade de peso precisa ser reconciliada com o contrato informado

- **Evidência:** código acrescenta `g` diretamente ao campo `peso`, sem conversão; produto 1 mostra “1 g”. Na conversa anterior, a unidade informada para o backend foi kg.
- **Arquivos:** `components/product/product-description.tsx:57`, `lib/api/products.ts`, `lib/api/types.ts`.
- **Impacto UX:** possível informação física incorreta. **CRO:** perda de confiança ou expectativa errada caso a unidade continue sendo kg.
- **Correção:** reconfirmar contrato atual e cadastro. Só então converter kg→g para joias ou exibir kg corretamente. Não fazer conversão automática baseada apenas no histórico.
- **Complexidade:** B após confirmação.
- **Aceitação:** teste com valor conhecido confere unidade de origem e apresentação; todas as dimensões/unidades são inequívocas.
- **Base:** rótulo/código comprovados; incorreção do dado atual é **hipótese pendente de confirmação**. [Especificações](ux-ui-audit-assets/prod-product-expanded-390.png).

### P2-21 — Catálogo depende de hidratação para ficar visível

- **Evidência:** com JavaScript desativado, HTML dos produtos existe, mas cards ficam com opacidade 0. `RevealProduct` começa oculto e revela por efeito/IntersectionObserver. Redução de movimento foi considerada no componente, mas não resolve falha de JS em navegação normal.
- **Arquivo:** `components/layout/reveal-product.tsx:52`.
- **Impacto UX:** falha/carregamento incompleto de JS pode deixar o catálogo visualmente vazio. **CRO:** risco sob conexão instável; frequência real desconhecida.
- **Correção:** conteúdo visível por padrão; animação como melhoria progressiva, sem bloquear a informação comercial.
- **Complexidade:** B/M.
- **Aceitação:** catálogo legível sem JS ou antes de hidratar; falha de script não oculta produtos; animação respeita redução de movimento.
- **Base:** reprodução técnica comprovada; prevalência em usuários é hipótese. [Captura sem JS](ux-ui-audit-assets/prod-catalog-nojs-390.png).

### P2-22 — Responsividade de interação merece investigação focada

- **Evidência:** menu mobile teve duração Event Timing de 208–232 ms na segunda rodada com CPU 4×; LCP do produto variou de 1,424 a 2,624 s. Isso não é INP de campo nem prova de problema universal.
- **Arquivos candidatos:** `components/layout/navbar/mobile-menu.tsx`, `components/layout/app-shell.tsx`, `components/layout/reveal-product.tsx`, limites de componentes cliente e imagens. Atribuição causal ainda não feita.
- **Impacto UX:** possível demora perceptível em aparelhos modestos. **CRO:** risco de perda de fluidez, sem causalidade medida.
- **Correção:** perfil direcionado em aparelho representativo e navegador do Instagram; identificar trabalho de renderização/script antes de alterar arquitetura. Não substituir bibliotecas nem adicionar dependências apenas por esta amostra.
- **Complexidade:** M de investigação, correção a estimar.
- **Aceitação:** benchmark reproduzível e comparação antes/depois; dados de campo p75 quando disponíveis; sem regressão de foco e estabilidade.
- **Base:** sinal de laboratório, **hipótese de impacto real**. [Resultados](ux-ui-audit-assets/performance.json).

### P3-23 — Identidade e tokens não são consistentes entre contextos

- **Evidência:** texto PLATUN oculto entre `md` e `lg`; em 768 px resta símbolo discreto. Botões/preços usam azul vivo, popup azul-marinho, seleção do texto usa teal/pink. Fonte computada do body é a pilha de sistema; a variável Geist é incluída, mas não aplicada como família no body. Bordas, pílulas e tamanhos são repetidos em componentes.
- **Arquivos:** `components/layout/navbar/index.tsx`, `components/layout/app-shell.tsx`, `app/globals.css`, `components/label.tsx`, componentes de conta/pagamento.
- **Impacto UX:** menor reconhecimento e consistência. **CRO:** hipótese de percepção menos distintiva; “premium” não é uma propriedade objetivamente medida por cores.
- **Correção:** pequeno conjunto de tokens semânticos por tenant: marca, ação, superfície, texto, erro, foco, raio e espaçamento. Manter azul-marinho/prata/branco/ciano, com contraste. Definir uso de fonte e evitar carregar uma família sem aplicá-la. Não construir um novo framework de design.
- **Complexidade:** M, implementação gradual.
- **Aceitação:** nome/marca identificáveis nos cinco breakpoints; tokens usados nos componentes compartilhados; temas de tenants não vazam entre si; estados claros/escuros equivalentes.
- **Base:** fatos de CSS comprovados; avaliação estética é hipótese profissional. [Tablet](ux-ui-audit-assets/prod-home-768.png).

## 7. Acessibilidade: resultado por aspecto

| Aspecto | Resultado da amostra | Interpretação |
|---|---|---|
| 1.4.3 Contraste | Falhas numéricas em rodapé, avaliações dark e quantidade no modal local. | Correção necessária; P1-06. |
| 4.1.2 Nome/papel/valor | Diálogo mobile sem nome; estrelas com ARIA inadequado em fixture. | P2-07; requer confirmação com leitor de tela após ajuste. |
| 1.1.1 Conteúdo não textual | Foto principal com nome de arquivo. | P2-13; axe não detecta adequação editorial de todo alt. |
| 2.2.2 Pausar/parar/ocultar | Autoplay sem pausa persistente; pausa temporária e reduced-motion presentes. | P2-12. Não basta obrigar o usuário a manter foco/hover para poder ler outro conteúdo. |
| 2.1.1 Teclado / 2.1.2 Sem armadilha | Tab permaneceu no menu e zoom; Escape fechou e devolveu foco após a transição. | Comportamento observado apenas nesses diálogos; não certifica toda a loja. |
| 1.4.10 Reflow | Sem overflow a 320 px em home/produto/cadastro e nas cinco resoluções principais. | Não houve teste completo de zoom nativo 400%. |
| 2.5.8 Tamanho de alvo | Controles principais de 44 px; alternador de visualização de 36 px; remover item de 24 px. | Não confundir recomendação de 44 px com mínimo AA de 24 px e suas exceções. |
| 3.3.1/3.3.2 Erros e instruções | Cadastro associa erro ao campo; foco fica no submit; ajuda antecipada incompleta. | P2-18; deficiência de UX não equivale automaticamente a todos esses critérios falharem. |
| Estrutura/landmarks | Home sem H1; navs sem nomes únicos; WhatsApp fora de landmarks. | Parte são alertas de boas práticas do axe; não contabilizados automaticamente como infrações WCAG AA. |
| Foco visível e sobreposição | Estilos existem; WhatsApp cobre conteúdo em posições observadas. | Necessária inspeção completa de 2.4.7/2.4.11 e contraste de foco, incluindo todos os estados. |

**Conclusão:** a amostra não atende integralmente ao objetivo WCAG 2.2 AA. Não é possível declarar conformidade com base em scanner ou nas capturas. Nenhum “zero erros” de uma página local deve ser extrapolado ao sistema.

## 8. Performance, imagens e renderização

### Métricas de laboratório

Chromium headless, viewport 390 × 844, locale pt-BR, CPU desacelerada 4×, latência adicionada 150 ms, download 200.000 B/s (~1,6 Mb/s), upload 93.750 B/s. Cache do navegador desabilitado via CDP; CDN/servidor não foram esvaziados. Consentimento já recusado. Três navegações completas por página, leitura após carregamento e uma interação. Host compartilhado; resultados sujeitos a variação.

| Página | LCP das 3 execuções | Mediana LCP | CLS por janela, máximo nas execuções | Interação amostrada |
|---|---|---:|---:|---|
| Home | 1,364 / 1,496 / 0,820 s | 1,364 s | 0,0025 | Abrir busca/menu: 232 / 208 / 224 ms |
| Produto 1 | 1,424 / 2,284 / 2,624 s | 2,284 s | 0,0025 | Abrir descrição: 152 / 136 / 168 ms |

O LCP observado foi a imagem do produto, não o popup, porque o consentimento já estava recusado. Na primeira visita, a avaliação precisa considerar também o popup e sua interferência comercial. CLS foi calculado por janelas de sessão a partir de `layout-shift`, excluindo entradas com interação recente, apenas no período observado. Não mede toda uma sessão longa.

**INP de campo: não mensurado.** Event Timing de uma ação não é substituto do INP do ciclo completo nem do p75 de usuários. Não há acesso a CrUX/Search Console ou RUM neste trabalho. Referências de boa experiência: LCP ≤2,5 s, INP ≤200 ms e CLS ≤0,1, avaliados em campo no percentil apropriado; não declarar “Core Web Vitals aprovados” com estes números.

### Imagens

`next/image` e URLs `/_next/image` foram observados; configuração permite AVIF/WebP, atributos `sizes` estão presentes e imagem principal tem prioridade no código. Isso é base técnica, não prova de que todo arquivo está no tamanho/qualidade ideal. Recursos medidos no conjunto home ficaram aproximadamente em 368–377 KiB e no produto em 327 KiB na rodada de performance, sem incluir de forma garantida todo tráfego cross-origin, documento ou custo de prefetch. Não interpretar como peso total universal.

No produto, `sizes="66vw"` em desktop pode superestimar a largura efetivamente ocupada após contêiner, coluna e limite de altura; medir antes de ajustar. Galeria apresenta um único recurso no produto amostrado. Priorizar uma vista útil de detalhe/escala/parte interna quando houver fotografia real; não aumentar quantidade só para preencher a interface.

### Renderização e componentes

- A home usa componentes de servidor, mas depende do catálogo para compor destaques; com menos de três itens, `ThreeItemGrid` retorna `null`. É um risco de generalização SaaS identificado em código, não ocorrido na produção observada; definir fallback simples no futuro.
- `RevealProduct` oculta conteúdo antes da hidratação: P2-21.
- Galeria/recomendação/menus têm estado cliente; perfil deve identificar trabalho real antes de mover fronteiras ou trocar bibliotecas.
- Algumas raízes de layout separadas existem por privacidade. Não recomendar unificá-las apenas para economizar navegação: a finalidade de isolamento precisa ser preservada.
- Componentes Price, botões, formulários e estados podem ser padronizados gradualmente. O problema é consistência semântica/visual, não ausência total de reutilização.
- A versão Next.js é canary. Isso é contexto de manutenção, não prova de defeito de UX; atualização precisa de tarefa própria e regressão dos fluxos críticos.

## 9. Heurísticas de Nielsen aplicadas

| Heurística | Resultado fundamentado |
|---|---|
| Visibilidade do estado | Loading/submissão existem no código; checkout não comunica claramente a próxima etapa e pedido usa status técnico. |
| Correspondência com mundo real | “BRL”, “Produto #1”, status ATIVO e metadescrição sobre backend fogem da linguagem de compra. |
| Controle e liberdade | X/Escape funcionam nos diálogos testados; autoplay não oferece pausa duradoura; esvaziar carrinho não tem recuperação explícita. |
| Consistência e padrões | CTA, cores, moeda e nomes acessíveis variam entre contextos; lupa se apresenta como ação mas é decorativa. |
| Prevenção de erros | Falta orientação de tamanho do anel; confirmação antes do resumo mobile; regras do cadastro aparecem tarde. |
| Reconhecimento em vez de memória | Nome do produto deveria substituir ID nas avaliações; login precisa retomar contexto. |
| Flexibilidade e eficiência | Busca por Enter e modos de visualização existem; eficiência comparativa mobile e continuidade precisam melhorar. |
| Estética e minimalismo | Popup longo e fotos/títulos dominantes; reduzir carga sem retirar informações essenciais. |
| Reconhecer e recuperar erros | Cadastro tem mensagens por campo, mas não conduz foco; vazios de conta/pedidos oferecem pouca saída. |
| Ajuda e documentação | Contatos presentes; entrega/troca/garantia/tamanho não encontráveis na jornada analisada. |

## 10. Direção de melhoria, sem implementação

### Ordem sugerida para aprovação

1. **Clareza e confiança:** políticas reais, custo/entrega, informação de tamanho, texto de consentimento e preço pt-BR.
2. **Continuidade e revisão:** retorno após login, layout do checkout, hierarquia do CTA e proteção de ações destrutivas. Mudanças de fluxo precisam ser aprovadas separadamente de ajustes puramente visuais.
3. **Acessibilidade:** contraste, diálogo nomeado, alt editorial, estrelas, foco de validação e pausa do carrossel.
4. **Descoberta e conteúdo:** home com proposta clara, categorias contextualizadas, busca acionável, pós-compra e SEO.
5. **Consistência e performance:** tokens por tenant, tipografia e otimização orientada por medição.

Preservar autenticação, estoque, total do pedido, regras de parcelamento, tokenização, Device ID, PIX, contratos de API, isolamento de privacidade e todos os relacionados existentes. Nenhuma recomendação autoriza implementação automática.

### Hipóteses para pesquisa com consumidores

| Hipótese | Como validar sem inventar causalidade |
|---|---|
| Popup resumido melhora entendimento e continuidade | Teste moderado de primeira visita; pedir que expliquem escolha e marca. Depois experimento apenas se tráfego permitir. |
| Guia de tamanho reduz hesitação | Tarefa “escolha um anel que sirva”; medir dúvidas e erros, não só clique no CTA. |
| Informação de entrega/garantia é decisiva | Observar o que falta antes de decidir; comparar com dados reais de suporte e abandono. |
| Grade compacta ajuda comparação por orçamento | Comparar tempo/sucesso em localizar três peças dentro de faixa de preço. |
| Retorno ao contexto reduz perda após login | Medir retomada da intenção e taxa de avanço por dispositivo, sem registrar dados sensíveis. |
| Revisão antes do botão melhora compreensão | Pedir ao usuário explicar total e consequência de “Confirmar pedido”, antes de clicar. |

Começar com 5–8 participantes do público-alvo para descoberta qualitativa, incluindo baixa familiaridade digital e necessidades de acessibilidade. Não usar essa amostra para estimar uplift estatístico. Segmentação mobile/desktop e origem Instagram exige dados autorizados; não ativar ferramentas novas sem revisão de privacidade.

## 11. Critérios gerais de aprovação de uma futura implementação

- Repetir as cinco resoluções, temas claro/escuro, estados vazios/erro/loading e 320 CSS px; complementar com iOS/Android reais e navegador do Instagram.
- Validar teclado e pelo menos um leitor de tela desktop e um mobile; ausência de erro axe não substitui teste manual.
- Não alterar preços, parcelas, frete ou estoque na camada visual; não fabricar prova social, políticas, disponibilidade ou condições financeiras.
- Confirmar que login retoma o contexto sem redirecionamento externo e que confirmações não geram submissões duplicadas.
- Comparar métricas nas mesmas condições; coletar dados de campo quando houver base legítima e disponibilidade.
- Revisar textos comerciais com a operação. Numeração, unidade de peso, garantia e entrega permanecem dependências de conteúdo/contrato.
- Manter o repositório reutilizável: tokens e textos configuráveis onde há variação de marca, sem abstrações que não resolvam uma necessidade concreta.

## 12. Evidências e referências

Os screenshots abaixo são amostras. A [matriz completa](ux-ui-audit-assets/SCREENSHOTS.md) contém as 80 combinações principais. Telas `local-*` usam dados fictícios e não comprovam sucesso transacional em produção.

### Primeiro contato

![Popup público em 360 por 800](ux-ui-audit-assets/prod-consent-360.png)

### Produto mobile

![Produto público em 390 por 844, CTA quase fora da tela](ux-ui-audit-assets/prod-product-390.png)

### Checkout local

![Checkout fictício em 390 por 844 com confirmação antes do resumo](ux-ui-audit-assets/local-checkout-390.png)

### Identidade no tablet

![Home pública em 768 por 1024, sem nome PLATUN no cabeçalho](ux-ui-audit-assets/prod-home-768.png)

### Arquivos de evidência

- [Capturas por página/resolução](ux-ui-audit-assets/SCREENSHOTS.md).
- [DOM, metadados, geometria e imagens públicas](ux-ui-audit-assets/prod-results.json).
- [DOM e geometria das telas privadas fictícias](ux-ui-audit-assets/local-results.json).
- [Acessibilidade pública e teclado](ux-ui-audit-assets/accessibility.json).
- [Interações, redirecionamento local e vazios](ux-ui-audit-assets/interactions.json).
- [Autoplay, redução de movimento, sem JS e acessibilidade local](ux-ui-audit-assets/extra.json).
- [Medições finais de laboratório](ux-ui-audit-assets/performance.json).

### Referências de avaliação

- [WCAG 2.2 — W3C](https://www.w3.org/TR/WCAG22/): referência de critérios; a auditoria não é certificação.
- [Contraste mínimo — W3C](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum): limiares conforme tamanho/peso do texto.
- [Tamanho mínimo do alvo — W3C](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum): 24 CSS px e exceções, distinto da recomendação de conforto de 44 px.
- [Pausar, parar e ocultar — W3C](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html): controle de movimento/atualização automáticos.
- [Conteúdo não textual — W3C](https://www.w3.org/WAI/WCAG22/Understanding/non-text-content.html): equivalência de alternativas textuais.
- [Core Web Vitals — Google Search Central](https://developers.google.com/search/docs/appearance/core-web-vitals) e [relatório de campo — Search Console](https://support.google.com/webmasters/answer/9205520): distinguir laboratório, campo e limiares.
- [Heurísticas de usabilidade — Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/): estrutura de inspeção, não substituto de pesquisa com consumidores.

**Próximo passo:** revisar e aprovar o recorte de correções. Até essa aprovação, nenhuma alteração visual, funcional, de autenticação, API ou pagamento deve ser implementada a partir deste relatório.
