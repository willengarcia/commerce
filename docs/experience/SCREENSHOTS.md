# Evidências visuais — unboxing

Capturas locais, sem dados de produção. Os números indicam progresso de rolagem. As transições curtas de texto são finalizadas na captura para permitir inspeção do texto completo.

| Resolução | 0% | 15% | 25% | 50% | 75% | 100% |
| --- | --- | --- | --- | --- | --- | --- |
| 360 × 800 | [0](screenshots/360-0.png) | [15](screenshots/360-15.png) | [25](screenshots/360-25.png) | [50](screenshots/360-50.png) | [75](screenshots/360-75.png) | [100](screenshots/360-100.png) |
| 390 × 844 | [0](screenshots/390-0.png) | [15](screenshots/390-15.png) | [25](screenshots/390-25.png) | [50](screenshots/390-50.png) | [75](screenshots/390-75.png) | [100](screenshots/390-100.png) |
| 768 × 1024 | [0](screenshots/768-0.png) | [15](screenshots/768-15.png) | [25](screenshots/768-25.png) | [50](screenshots/768-50.png) | [75](screenshots/768-75.png) | [100](screenshots/768-100.png) |
| 1366 × 768 | [0](screenshots/1366-0.png) | [15](screenshots/1366-15.png) | [25](screenshots/1366-25.png) | [50](screenshots/1366-50.png) | [75](screenshots/1366-75.png) | [100](screenshots/1366-100.png) |
| 1920 × 1080 | [0](screenshots/1920-0.png) | [15](screenshots/1920-15.png) | [25](screenshots/1920-25.png) | [50](screenshots/1920-50.png) | [75](screenshots/1920-75.png) | [100](screenshots/1920-100.png) |

Também foram verificados [movimento reduzido](screenshots/reduced-motion.png) e [WebGL indisponível](screenshots/no-webgl.png).

## Correção dos títulos em computadores com pouca altura disponível

O tamanho das letras passou a considerar a altura e a largura da janela. O bloco de texto é centralizado no espaço entre cabeçalho e navegação, com espaçamento mais compacto abaixo de 650px de altura. O canvas também recebe uma área menor nessas janelas.

Os testes comparam os limites do bloco de texto com cabeçalho e navegação em três etapas, além de verificar overflow horizontal. Estas resoluções em pixels CSS cobrem também proporções próximas às de um desktop com ampliação do navegador:

- [1424 × 629](screenshots/1424x629-title.png).
- [1187 × 524](screenshots/1187x524-title.png).
- [1366 × 600](screenshots/1366x600-title.png).
- [1920 × 600](screenshots/1920x600-title.png).

![Títulos em janela baixa](screenshots/1187x524-title.png)
