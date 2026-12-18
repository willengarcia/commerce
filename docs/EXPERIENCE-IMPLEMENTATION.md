# PLATUN — experiência de unboxing

Data: 04/12/2026. Branch: `develop`. Rota local: http://localhost:3000/experience.

## Estado da entrega

Implementação experimental para homologação, com cena 3D real controlada por rolagem. A homepage não foi substituída. Não houve commit, push, merge ou deploy. `main` e `origin/main` estavam em `b0980381` ao iniciar o trabalho; `develop` foi criada a partir desse ponto atualizado, sem upstream de produção.

O resultado é um estudo procedural de direção visual. Não equivale a uma fotografia de campanha nem reproduz um SKU ou uma embalagem comercial específicos. Essa distinção aparece na própria interface. A aprovação estética e a medição em aparelhos físicos continuam necessárias antes da integração comercial.

## Experiência e arquitetura

| Parte | Responsabilidade |
| --- | --- |
| `app/(experience)/layout.tsx` | Root layout independente, linguagem pt-BR e estilos globais existentes. Não monta o shell comercial. |
| `app/(experience)/experience/page.tsx` | Rota de homologação, metadata e `noindex, nofollow`. |
| `components/experience/JewelryUnboxing.tsx` | Storytelling HTML, carregamento dinâmico, etapas, links, modos estático/interativo, observação de visibilidade e limite de erros. |
| `JewelryScene.tsx` | Canvas R3F, câmera, pose determinística, renderização sob demanda, DPR adaptativo, perda de contexto e exportação somente em desenvolvimento. |
| `JewelryBox.ts` | Caixa, tampa, pivô, dobradiças, almofadas e símbolo oficial em geometria extrudada; texturas originais e descarte dos recursos. |
| `JewelryModel.ts` | Anel ilustrativo com aro, cesta, seis garras e pedra facetada independente. |
| `SceneLighting.tsx` | Luzes de estúdio e mapa de reflexão gerado com Lightformers. |
| `ScrollTimeline.ts` | GSAP/ScrollTrigger com scrub, sem interceptar gestos ou eventos de roda. |
| `config.ts` | Textos, cores, parâmetros principais de câmera, iluminação, materiais e transformação por progresso. |
| `ExperienceFallback.tsx` | Versão estática com imagem, mensagem e acesso ao catálogo. |
| `experience.module.css` | Composição editorial, estados de foco e enquadramentos responsivos isolados. |

A área de rolagem mede 500svh, com palco sticky. O progresso controla diretamente a câmera, a tampa e a joia, sem acumular transformações. Voltar a rolagem restaura a mesma pose. Há cinco etapas com os textos solicitados e limiares de 15%, 35%, 65% e 85%. A etapa final apresenta PLATUN, “Elegância em cada detalhe.” e o CTA para `/search`.

“Ir para a loja” permanece disponível. Os cinco botões permitem navegar por teclado sem atravessar toda a rolagem. Textos e CTA são HTML; o canvas decorativo é ocultado de leitores de tela. A narrativa também possui descrição textual. Sem JavaScript, um aviso fornece o link direto à coleção.

Não foram modificados backend, banco, APIs, autenticação, carrinho, checkout, pagamentos, analytics ou variáveis de produção. A rota não depende de chamadas comerciais. A troca entre root layouts pode provocar navegação completa ao acessar a loja; isso é deliberado nesta fase isolada.

## Modelagem, materiais e arquivos

Blender, Blender MCP, Frontend Design Skill e MCPs dedicados de Playwright/Chrome DevTools não estavam disponíveis. Foi usada a alternativa procedural autorizada no briefing, sem instalar programas de sistema. O Playwright já instalado executou Chromium local e inspeção visual por screenshots.

O arquivo `public/models/platun-unboxing-study.glb` tem 1.693.032 bytes. Contém `BoxBase`, `BoxLid`, `BoxHinge`, `VelvetInterior`, `JewelrySupport`, `BrandLogo` e `JewelryModel`. A tampa gira no pivô `[0, 0.96, -1.175]`; a marca é filha da tampa. O GLB preserva materiais PBR, texturas e extensões de sheen, transmissão, volume, IOR e dispersão. Não inclui a timeline GSAP ou iluminação da página.

O runtime gera o modelo por código e não baixa esse GLB. Isso permite ajustar o estudo sem ferramentas externas e evita carregar geometria duplicada. Para um produto real, substituir o factory da joia ou introduzir um carregador GLTF mantendo o grupo `JewelryModel`, sua origem e contrato de transformações.

O veludo usa normal e roughness maps de 128 × 128 gerados com semente fixa, repetição UV e sheen. A prata usa metalness 1; a pedra usa transmissão 0,96, IOR 2,42 e dispersão 0,025. O mapa de estúdio é gerado localmente em vez de baixar um HDRI de terceiros. Há sombras de contato suavizadas, antialiasing, ACES Filmic e saída sRGB.

Não foram acrescentados SSAO, depth of field ou partículas: não houve benefício demonstrado que justificasse seu custo. A oclusão é aproximada pelas sombras de contato e geometria; não existe mapa AO bakeado. O GLB não usa Draco/Meshopt, pois é um arquivo de intercâmbio, não um download da página.

`public/experience/unboxing-poster.png` é uma captura estática da própria cena, utilizada somente no fallback. Para regenerar ambos, com o servidor de desenvolvimento na porta 3000 e o navegador de testes disponível, executar `node scripts/export-experience.cjs` na raiz do repositório. A função de exportação do canvas só existe em desenvolvimento.

## Dependências e direitos de uso

| Recurso | Versão/origem | Condição |
| --- | --- | --- |
| Three.js | 0.180.0 | MIT; geometria, materiais, GLTFExporter e SVGLoader. |
| React Three Fiber | 9.4.0 | MIT; série 9 compatível com React 19. |
| React Three Drei | 10.7.6 | MIT; iluminação e sombras de contato. |
| GSAP e ScrollTrigger | 3.14.2 | Standard License gratuita para uso comercial conforme condições do fornecedor; não é MIT. |
| @types/three | 0.180.0, desenvolvimento | MIT. |
| Modelos e mapas | Criados proceduralmente neste projeto | Sem download de modelos, fotos, texturas ou HDRIs externos. |
| Marca | `public/brand/platun-horizontal.svg` e `platun-symbol.svg` existentes | Identidade da PLATUN preservada; direitos de marca permanecem com seu titular. |
| Fontes | Georgia e famílias de sistema | Referenciadas via CSS; nenhum arquivo de fonte externo redistribuído. |

Fontes: [Three.js — licença MIT](https://github.com/mrdoob/three/blob/dev/LICENSE), [Fiber — compatibilidade](https://r3f.docs.pmnd.rs/getting-started/introduction), [Fiber — renderização sob demanda](https://r3f.docs.pmnd.rs/advanced/scaling-performance), [GSAP — Standard License](https://gsap.com/community/standard-license/). A licença GSAP tem restrições próprias para construtores visuais sem código concorrentes do Webflow; reavaliar essa condição se o SaaS evoluir de storefront para esse tipo de produto. Não foram utilizados serviços pagos.

A instalação via pnpm adicionou as versões fixadas e atualizou `pnpm-lock.yaml`. O pnpm retornou aviso/erro de aprovação de build de `sharp@0.34.5`; scripts de instalação não foram habilitados indiscriminadamente. A compilação local posterior passou com os artefatos disponíveis neste ambiente. Uma instalação limpa precisa respeitar a política de dependências já adotada pelo projeto.

## Verificação

O projeto não possui um comando ESLint. Seu comando `test` executa a verificação Prettier. A verificação global encontrou 128 arquivos com formatação divergente, incluindo o lockfile regenerado e arquivos anteriores à experiência. Arquivos não relacionados não foram reformatados. O escopo novo passou pela formatação específica.

A compilação de produção com webpack passou em uma cópia isolada, sem substituir o `.next` usado pela prévia. A API dessa compilação foi um servidor fictício local que rejeita escritas; não foram realizados pedidos nem pagamentos reais. Houve avisos da dependência existente `baseline-browser-mapping` sobre dados desatualizados.

Validações reproduzíveis, a partir da raiz:

```text
pnpm typecheck
pnpm test:customer
pnpm test:privacy
pnpm test:experience
pnpm test:experience:browser
```

O teste de navegador pode usar um servidor compilado existente com `EXPERIENCE_TEST_URL=http://localhost:3197`; sem essa variável usa a prévia na porta 3000. O teste espera o primeiro frame antes de avançar. Uma rodada concorrente com o build teve dois timeouts de inicialização de cinco segundos; o prazo foi uniformizado para 20 segundos, sem remover as verificações.

Os testes verificam pose reversível, fronteiras da timeline, hierarquia do GLB, materiais exportados, cinco resoluções, seis progressos, ausência de overflow horizontal, links do catálogo, navegação com Enter, parada de frames em repouso, reduced motion, indisponibilidade/perda de WebGL e mudança da preferência de movimento. Também verificam ausência de exceções não tratadas e requisições para API comercial, Clarity ou Mercado Pago nessa rota. Não constituem regressão completa de todos os fluxos comerciais.

## Capturas e inspeção visual

As capturas finais encontram-se em `docs/experience/screenshots/`; o índice está em `docs/experience/SCREENSHOTS.md`. Cobrem 360 × 800, 390 × 844, 768 × 1024, 1366 × 768 e 1920 × 1080 nos progressos 0%, 15%, 25%, 50%, 75% e 100%, mais os estados estáticos.

O ciclo visual corrigiu a caixa segmentada inicial, o corte da tampa, a sobreposição do CTA no mobile e o enquadramento lateral inadequado do tablet. A composição passou a usar texto acima da cena até 1023px. As capturas finais interrompem a breve transição de entrada do texto para mostrar seu estado completo; a animação 3D permanece na pose correspondente ao scroll.

## Limites e próximos refinamentos

- O acabamento procedural ainda é perceptível: a microtextura não reproduz fibras reais, a montagem da caixa é simplificada e não possui costura ou irregularidades físicas digitalizadas.
- A pedra tem facetas, transmissão e reflexos de ambiente, mas não simula cáusticas e múltiplas reflexões internas como um render offline. Em alguns ângulos ela aparenta cinza, em vez de apresentar o brilho de uma fotografia macro de joalheria.
- O orçamento visual evita pós-processamento pesado. Refinamento de materiais e um modelo artístico em Blender, quando autorizado/disponível, são o caminho para a qualidade publicitária pretendida.
- A suspensão usa renderização sob demanda, visibilidade do documento e IntersectionObserver. A aba parada não mantém um loop de animação contínuo. O DPR inicia em 1 no mobile e 1,5 no desktop e cai para 0,85 quando os primeiros 24 intervalos ativos indicam lentidão. Essa heurística é simples, não um classificador de hardware.
- Não há garantia de 60 FPS em desktop ou 30 FPS em telefones reais sem ensaio físico. Emulação de viewport não reproduz GPU, memória, temperatura, Safari/iOS ou o navegador interno do Instagram.
- Os testes automáticos de acessibilidade são parciais; não substituem revisão com leitores de tela, ampliação, gestos e aparelhos reais.
- Integração à homepage, assets de produtos reais, publicação e operações Git de compartilhamento dependem da aprovação do usuário, conforme o briefing.
