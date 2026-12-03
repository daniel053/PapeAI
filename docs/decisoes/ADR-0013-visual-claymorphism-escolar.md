# ADR-0013 — Linguagem visual Claymorphism escolar (cards e ícones de massinha)
- **Status:** Aceita (2026-12-03)
- **Data:** 2026-12-03 (proposta e aceita na mesma sessão)
- **Decisor:** dono do projeto · **Proposta por:** IA
- **Requisitos relacionados:** RNF-03 (acessibilidade), identidade "parece escola, não cassino" (`design/identidade-visual-e-marca.md`), ADR-0010 (público), ADR-0012 (componentes nativos)

## Contexto
O dono pediu que as telas tivessem cara de **ambiente escolar amigável**, no estilo **Claymorphism**: cards táteis com volume, ícones e ilustrações com aspecto de massinha (não só ícones planos) e destaque forte nos **pontos de atenção** (avisos, pendências, dicas, conquistas).

O pedido falava em "público infantil e juvenil", o que conflita com a ADR-0010 (Termos só para maiores de idade, exigência do titular da chave de API). **Decisão do dono (2026-12-03): só o visual fica lúdico; o público e os Termos continuam 18+.** Um app com público infantil e juvenil de verdade segue no backlog (BL-20).

Restrições técnicas: CSP sem `unsafe-inline` (nada de `style` embutido nem imagens de outras origens: `img-src 'self' data:`), nenhuma dependência nova (ADR-0012), contraste AA nos dois temas.

## Opções consideradas
| Opção | Prós | Contras |
|---|---|---|
| **Clay nos cards, botões principais e pontos de atenção; navegação, texto e campos calmos** | Lúdico e tátil onde importa; leitura confortável; risco baixo de contraste | Menos "massinha" que a versão total |
| Clay em tudo (barra, campos, abas, alternadores) | Mais lúdico | Pesado; sombras internas em campos confundem estado (foco, erro); mais risco de contraste |
| Manter o visual plano da F01 | Nenhum trabalho | Não atende ao pedido do dono |

Para os ícones 3D: imagens geradas por ferramenta de IA gastariam créditos e criariam arquivos que ainda não existem. Optou-se por **SVG próprio com volume** (gradientes radiais e brilho), com uma vaga pronta para trocar por imagem 3D final depois.

## Decisão
1. **Superfícies clay:** cantos bem arredondados (`--radius-card` 28 px, `--radius-control` 16 px) e profundidade por sombras **neutras** (marrom quente, nunca coloridas): sombra externa suave + luz interna em cima + sombra interna embaixo. Tokens `--shadow-clay`, `--shadow-clay-sm` e `--shadow-clay-pressed`, redefinidos no tema escuro.
2. **Onde entra:** `Card`, `Callout`, botões cheios (principal e perigo), botão secundário, diálogo, avisos (toast) e o aviso de nova versão. Barra superior, barra inferior, campos, abas, alternador e escolha única continuam planos.
3. **Pontos de atenção:** componente `Callout` com quatro tipos, cada um com tom suave e ícone clay próprios: `tip` (amarelo, lâmpada), `secure` (azul, cadeado), `achievement` (verde-menta, estrela) e `pending` (coral, relógio). O título sempre diz o tipo em palavras (cor nunca é o único sinal).
4. **Ícones clay:** `ClayIcon` em `app/src/ui/clay/` (lâmpada, cadeado, estrela, relógio, balão de conversa, paleta), em SVG com gradientes radiais e sombra de contato. São decorativos (`aria-hidden`), com cores fixas como o mascote, e não usam `style`.
5. **Vaga de mídia:** `ClayMedia` mostra o SVG e aceita `src` com uma imagem 3D final em `app/public/clay/` (tipo `ClayAssetPath`, que só aceita `/clay/*.webp|png|avif`). Se o arquivo faltar ou quebrar, volta para o SVG. A tela nunca mostra imagem quebrada.
6. **Paleta:** neutros quentes (tom de papel) no lugar do slate padrão; tons novos `sun-100`, `mint-100` e `coral-100` só para o fundo dos `Callout`s. Um único acento (azul escola) continua marcando ações.
7. **Tipografia:** títulos em Nunito com peso 600 (antes 800). A hierarquia vem do tamanho.
8. **Movimento:** ao tocar, o botão clay afunda 2 px (classe `clay-press`, anima só `transform` e `box-shadow`). Respeita `prefers-reduced-motion`.

## Consequências
- ➕ Visual tátil e escolar, coerente com o mascote 3D (F08).
- ➕ Nenhuma dependência nova; CSP inalterada.
- ➕ Contraste conferido por teste: 7 pares novos em `tokens.test.ts`, todos ≥ 4,5:1 nos dois temas.
- ➖ Sombras internas pesam um pouco mais para desenhar em aparelhos fracos. Limitadas a cards e botões, sem animação contínua.
- ➖ Ícones SVG feitos à mão são simples. Imagens 3D finais (render ou ilustração) entram pela vaga `ClayMedia` quando existirem.

## Quando revisitar
- Se o público mudar (nova ADR substituindo a ADR-0010): rever tom, tamanhos e ilustrações para crianças.
- Quando o mascote 3D (F08) estiver pronto: alinhar luz e materiais dos ícones a ele.
- Se medições em aparelhos Android fracos (F10) mostrarem quedas de quadros na rolagem.

## Documentos afetados
`design/identidade-visual-e-marca.md`, `design/ux-telas-e-acessibilidade.md`, `00-ESTADO-ATUAL.md`.
