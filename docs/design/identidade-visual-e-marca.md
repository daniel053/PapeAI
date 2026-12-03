# Identidade visual e marca

## Nome
- **Nome:** PapeAI (Q-01 confirmado em 2026-11-26). Mascote: macaco-sagui (Q-02).
- **Checagens antes da F11:** domínio (`.com.br`, `.app`), busca no INPI (classes 9 — software — e 41 — educação), nomes parecidos nas lojas, nome de usuário no GitHub/redes.
- **Domínio oficial** será publicado no README e dentro do app (anti-phishing, T16): *"O PapeAI só existe em `<dominio>` e `app.<dominio>`. Nunca pedimos sua chave por e-mail, mensagem ou link."*

## Personalidade da marca
Escola amigável · segura · inteligente · honesta · um pouco atrevida (modo sem filtro). **Parece escola, não cassino**: nada de excesso de brilho, moedas, caixas de prêmio.

## Logo — direções para a F01 (escolha do dono)
| Direção | Ideia | Prós | Contras |
|---|---|---|---|
| A — Mascote no balão | Cabeça do mascote dentro de um balão de fala | Liga marca, conversa e mascote | Depende do mascote estar definido |
| B — Wordmark | "PapeAI" com o "A" formando um balão de fala | Funciona sem o mascote; legível | Menos memorável |
| C — Monograma | "P" como balão de fala (ou com tufo de orelha do sagui) | Ótimo como ícone de app | Precisa de bom desenho |

Requisitos: SVG mestre; legível a 16 px (favicon); versões colorida/monocromática/negativa; ícone adaptável do Android (camada de frente + fundo, área segura central); sem gradientes finos que somem em tamanhos pequenos.

## Paleta e temas (claro e escuro — F01)
> Evitar o verde vivo característico de apps de idioma famosos. Azul transmite confiança/segurança; coral e amarelo dão calor e alegria.

Fonte da verdade: `app/src/ui/styles.css` (bloco `@theme` = tema claro; blocos `[data-theme="dark"]` e `@media (prefers-color-scheme: dark)` = tema escuro). O nome do token descreve o **papel**, não a cor: no tema escuro `ink-900` (texto principal) fica claro e `surface-0` (fundo) fica escuro.

| Token | Papel | Claro | Escuro |
|---|---|---|---|
| `--color-primary-600` | Ações principais, links, anel de foco | `#2F4AE0` (azul escola) | `#8FA2FF` |
| `--color-primary-700` | Hover de ações principais | `#2539B8` | `#B4C1FF` |
| `--color-primary-50` | Fundos suaves, item selecionado, Callout `secure` | `#EEF1FF` | `#232A52` |
| `--color-on-primary` | Texto/ícone sobre primary e error (botões cheios) | `#FFFFFF` | `#1A1714` |
| `--color-accent-500` | Destaques, mascote (**decorativo**) | `#FF6B4A` (coral) | igual |
| `--color-highlight-400` | Conquistas, XP (**decorativo**) | `#FFC93C` (amarelo) | igual |
| `--color-success-600` | Ícone de acerto, texto grande | `#1F9D63` | `#4FD18B` |
| `--color-success-700` | **Texto** de acerto | `#157A4C` (novo) | `#4FD18B` |
| `--color-warning-600` | Ícone de atenção, texto grande | `#B97800` | `#F5B83D` |
| `--color-warning-700` | **Texto** de atenção | `#8A5A00` (novo) | `#F5B83D` |
| `--color-error-600` | Ícone de erro, texto grande | `#D64545` | `#FF8A80` |
| `--color-error-700` | **Texto** de erro, botão "perigo" | `#B42318` (novo) | `#FF8A80` |
| `--color-error-800` | Hover do botão "perigo" | `#8F1C13` (novo) | `#FFB4AB` |
| `--color-ink-900` | Texto principal | `#1F1B16` | `#F5EFE6` |
| `--color-ink-600` | Texto secundário | `#5A5248` | `#B3A998` |
| `--color-line-200` | Divisórias e bordas decorativas | `#E8E1D6` | `#3D3830` |
| `--color-line-500` | Borda de controles (campo, trilho do alternador) — precisa de 3:1 | `#7A7064` | `#9C9282` |
| `--color-surface-0` | Fundo da página (tom de papel) | `#F7F3EC` | `#1A1714` |
| `--color-surface-1` | Superfícies clay (cartão, diálogo, aviso, barra inferior) | `#FFFDF9` | `#29251F` |
| `--color-sun-100` | Fundo do Callout `tip` (dica) | `#FFF1C7` | `#3D3320` |
| `--color-mint-100` | Fundo do Callout `achievement` (conquista) | `#DCF3E6` | `#1F3529` |
| `--color-coral-100` | Fundo do Callout `pending` (pendência) | `#FFE3DA` | `#3E2722` |

> Desde 2026-12-03 (ADR-0013) os neutros são **quentes** (tom de papel e massinha), no lugar do cinza-azulado (*slate*) padrão do Tailwind. O azul continua sendo o único acento de ação. O `background_color` do manifesto do PWA acompanha `surface-0` (`#F7F3EC`).

### Contraste (WCAG 2.x) — medido em 2026-12-03 (paleta clay, ADR-0013)
Cálculo pela fórmula WCAG 2.x (luminância relativa sRGB) em `app/src/ui/tokens/contrast.ts`. O teste `app/src/ui/tokens/tokens.test.ts` lê os valores direto do `styles.css` e **falha** se qualquer par abaixo cair do mínimo, em qualquer tema — a tabela não fica desatualizada em silêncio. Mínimos AA: **4,5:1** texto normal; **3:1** texto grande, ícones, bordas de controles e anel de foco (WCAG 1.4.3 e 1.4.11).

| Par (frente sobre fundo) | Onde aparece | Mínimo | Claro | Escuro |
|---|---|---|---|---|
| ink-900 sobre surface-0 | texto principal na página | 4,5 | 15,48 ✅ | 15,61 ✅ |
| ink-900 sobre surface-1 | texto em cartões, diálogos, avisos | 4,5 | 16,85 ✅ | 13,33 ✅ |
| ink-900 sobre primary-50 | texto em caixa azul suave / opção selecionada / Callout `secure` | 4,5 | 15,21 ✅ | 12,05 ✅ |
| ink-600 sobre surface-0 | texto secundário | 4,5 | 6,94 ✅ | 7,69 ✅ |
| ink-600 sobre surface-1 | dicas e descrições em cartões, item inativo da barra inferior | 4,5 | 7,56 ✅ | 6,56 ✅ |
| ink-600 sobre primary-50 | descrição de opção selecionada, corpo do Callout `secure` | 4,5 | 6,82 ✅ | 5,93 ✅ |
| primary-600 sobre surface-0 | links, wordmark, item ativo do menu | 4,5 | 5,98 ✅ | 7,46 ✅ |
| primary-600 sobre surface-1 | texto de botão secundário/discreto em cartões | 4,5 | 6,51 ✅ | 6,37 ✅ |
| primary-600 sobre primary-50 | botão em hover, ícone do item ativo | 4,5 | 5,87 ✅ | 5,76 ✅ |
| on-primary sobre primary-600 | botão principal, idioma ativo | 4,5 | 6,61 ✅ | 7,46 ✅ |
| on-primary sobre primary-700 | botão principal (hover) | 4,5 | 8,91 ✅ | 10,21 ✅ |
| on-primary sobre error-700 | botão "perigo" | 4,5 | 6,57 ✅ | 7,82 ✅ |
| on-primary sobre error-800 | botão "perigo" (hover) | 4,5 | 8,96 ✅ | 10,51 ✅ |
| error-700 sobre surface-0 | mensagem de erro de campo | 4,5 | 5,94 ✅ | 7,82 ✅ |
| error-700 sobre surface-1 | mensagem de erro em cartão | 4,5 | 6,47 ✅ | 6,67 ✅ |
| success-700 sobre surface-1 | texto de acerto | 4,5 | 5,27 ✅ | 7,85 ✅ |
| warning-700 sobre surface-1 | texto de atenção | 4,5 | 5,83 ✅ | 8,56 ✅ |
| line-500 sobre surface-0 | borda do campo, trilho do alternador (desligado) | 3 | 4,39 ✅ | 5,82 ✅ |
| line-500 sobre surface-1 | borda do campo em cartão | 3 | 4,77 ✅ | 4,97 ✅ |
| primary-600 sobre surface-0 | anel de foco, trilho do alternador (ligado) | 3 | 5,98 ✅ | 7,46 ✅ |
| surface-0 sobre line-500 | bolinha do alternador (desligado) | 3 | 4,39 ✅ | 5,82 ✅ |
| on-primary sobre primary-600 | bolinha do alternador (ligado) | 3 | 6,61 ✅ | 7,46 ✅ |
| success-600 sobre surface-1 | ícone de acerto | 3 | 3,41 ✅ | 7,85 ✅ |
| warning-600 sobre surface-1 | ícone de atenção | 3 | 3,60 ✅ | 8,56 ✅ |
| error-600 sobre surface-1 | ícone de erro | 3 | 4,31 ✅ | 6,67 ✅ |
| ink-900 sobre sun-100 | título do Callout `tip` (dica) | 4,5 | 15,21 ✅ | 10,85 ✅ |
| ink-600 sobre sun-100 | texto do Callout `tip` | 4,5 | 6,82 ✅ | 5,34 ✅ |
| ink-900 sobre mint-100 | título do Callout `achievement` (conquista) | 4,5 | 14,68 ✅ | 11,49 ✅ |
| ink-600 sobre mint-100 | texto do Callout `achievement` | 4,5 | 6,58 ✅ | 5,66 ✅ |
| ink-900 sobre coral-100 | título do Callout `pending` (pendência) | 4,5 | 14,06 ✅ | 12,10 ✅ |
| ink-600 sobre coral-100 | texto do Callout `pending` | 4,5 | 6,31 ✅ | 5,96 ✅ |
| primary-600 sobre primary-50 | link dentro do Callout `secure` | 4,5 | 5,87 ✅ | 5,76 ✅ |

- ✅ **Pendência da F01 resolvida:** os tons `-600` de status (success 3,41 · warning 3,60 · error 4,31 sobre `surface-1`) continuam só para **ícones e texto grande**. Para **texto normal** usar os `-700`: success-700 5,27 · warning-700 5,83 · error-700 6,47 sobre `surface-1`.
- accent-500 (2,82 sobre branco) e highlight-400 (1,54) são **decorativos**: nunca como cor de texto. Texto sobre highlight-400 no tema claro: ink-900 (11,62 ✅). ⚠️ No tema escuro `ink-900` vira claro — quando houver texto sobre amarelo (F09, conquistas), usar uma cor de texto **fixa** escura (`#0F172A`), não `ink-900`.
- Estados desativados (opacidade 60%) são isentos de contraste pela WCAG.
- O mascote 2D e os ícones clay têm cores fixas (são ilustração, não texto). No Início o sagui fica sobre um disco `primary-50`, o que separa a cabeça marrom do fundo nos dois temas. Revisar no mascote 3D (F08).

### Como o tema escuro é aplicado
- Preferência em Configurações: **Igual ao aparelho** (padrão) · **Claro** · **Escuro**. Fica salva no `localStorage` (`papeai.theme`), com `try/catch`, porque o armazenamento pode estar bloqueado (modo privado); nesse caso vale "igual ao aparelho".
- "Claro"/"Escuro" → `<html data-theme="light|dark">`. "Igual ao aparelho" → **sem** atributo, e a media query `prefers-color-scheme` decide.
- **Sem script inline** (a CSP proíbe `unsafe-inline`): quem aplica o atributo é o `ThemeProvider` (`app/src/ui/theme/`), montado na casca do app. Consequência conhecida e aceita: quem escolheu um tema **diferente** do aparelho pode ver um piscar rápido do outro tema no carregamento, até o JavaScript rodar. Quem usa "igual ao aparelho" não vê piscar, porque o CSS resolve sozinho antes do JS.
- Por que não a função CSS `light-dark()`: evitaria repetir os valores escuros, mas em navegador sem suporte (WebViews Android antigas, F10) a cor inteira seria descartada. Os dois blocos escuros repetidos são conferidos pelo teste (têm de ser idênticos).
- `color-scheme` acompanha o tema, então barras de rolagem e controles nativos também ficam escuros.

Regras: contraste AA (4,5:1 texto normal; 3:1 texto grande, ícones e bordas de controles); **cor nunca é o único sinal** (acerto/erro também com ícone e texto — essencial na avaliação de pronúncia; item ativo do menu também em negrito com pílula/sublinhado; alternador com posição da bolinha e ✓).

## Tipografia
- **Nunito** (títulos — arredondada, combina com o mascote) + **Inter** (texto) — ambas com licença OFL.
- **Self-hosted** em `app/public/fonts` (CSP e privacidade: nada de carregar de servidores externos).
- Tamanho base 16 px; escala modular; suporte a aumento de fonte do sistema.
- Pesos: títulos em Nunito **600** (a hierarquia vem do tamanho, não do peso); texto em Inter 400/500; negrito (700) só como sinal extra de item ativo na navegação. Títulos sem exclamação e sem saudação ("Oi! …"): dizem o que a tela é ou faz.

## Linguagem visual: Claymorphism escolar (ADR-0013)
> Público e Termos continuam 18+ (ADR-0010). O visual é **lúdico e escolar para todas as idades**: parece uma sala de aula com massinha de modelar, estojo e lancheira. São objetos macios, foscos e com peso, nunca brilho de cassino.

**Princípio:** a riqueza fica nos **momentos** (sagui, cards e pontos de atenção). A casca do app (barras de navegação, texto e campos) fica calma, para ler bem por muito tempo.

### Superfícies clay
| Token / classe | O que faz | Onde usar |
|---|---|---|
| `rounded-card` (28 px) | Canto do cartão | `Card`, `Callout`, diálogo, avisos, herói do Início |
| `rounded-control` (16 px) | Canto de controles | Campos, escolha única, idioma |
| `shadow-clay` | Sombra externa suave + luz interna em cima + sombra interna embaixo | Superfícies grandes: cartões, diálogo, avisos, botão secundário |
| `shadow-clay-sm` | Versão menor, para superfícies coloridas | Botões cheios (principal e perigo) |
| `shadow-clay-pressed` + classe `clay-press` | Ao tocar, o botão afunda 2 px | Todos os botões do `Button` |

Regras:
- Sombras **neutras** (marrom quente no claro, preto no escuro). Nunca sombra colorida nem brilho (*glow*).
- Cards clay não têm borda: a profundidade vem da sombra. No tema escuro, a diferença entre `surface-0` e `surface-1` também separa os planos.
- **Não** usar clay em campos de texto, abas, alternador, escolha única e barras de navegação: sombra interna nesses elementos confunde estado (foco, erro, selecionado).
- Canto aninhado: raio interno = raio externo − espaçamento (ex.: cartão 28 px com 20 px de espaçamento → elemento interno de 8 px ou mais).

### Pontos de atenção (`Callout`)
Use para tudo que o usuário **precisa notar**: avisos importantes, pendências, dicas e conquistas. Cada tipo tem um tom e um ícone clay, e o **título diz o tipo em palavras** (cor nunca é o único sinal).

| Tipo (`tone`) | Quando | Fundo | Ícone clay |
|---|---|---|---|
| `tip` | Dica, sugestão | `sun-100` (amarelo suave) | lâmpada (`bulb`) |
| `secure` | Segurança, privacidade, a chave | `primary-50` (azul suave) | cadeado (`lock`) |
| `achievement` | Conquista, sequência, meta batida | `mint-100` (verde-menta suave) | estrela (`star`) |
| `pending` | Pendência, algo em andamento, "em construção" | `coral-100` (coral suave) | relógio (`clock`) |

- Texto sempre `ink-900` (título) e `ink-600` (corpo), conferidos por teste nos dois temas.
- Erros de verdade (falha de rede, chave inválida) continuam nos avisos (`Toast`) e nas mensagens de campo, com cor de status. O `Callout` não substitui mensagem de erro.
- No máximo 2 ou 3 `Callout`s por tela. Se tudo é destaque, nada é.

### Ícones e ilustrações clay
- **Ícones de interface** (navegação, botões, campos): continuam com traço simples em `app/src/ui/icons.tsx` (grade 24×24, traço 2, pontas redondas, cor = cor do texto). Sem pacote de ícones (ADR-0012).
- **Ícones clay** (pontos de atenção, cabeçalho de cartões, estados vazios): `ClayIcon` em `app/src/ui/clay/ClayIcon.tsx`. São SVG com gradiente radial (luz vinda do alto à esquerda), um brilho branco e uma sombra de contato desfocada. Cores fixas, como o mascote. São **decorativos** (`aria-hidden`): o significado está no texto ao lado. Conjunto atual: `bulb`, `lock`, `star`, `clock`, `chat`, `palette`.
- **Mascote 2D** (`app/src/mascot/MascotPlaceholder.tsx`): desenhado como massinha, com as cores da referência `design/imagem mascote esperado.png` (cabeça marrom, rosto creme, tufos brancos em leque, olhos verde-escuros). É substituído pelo 3D na F08.

#### Convenção para imagens 3D finais
1. Arquivo quadrado, fundo transparente, pelo menos 192×192 px (ideal 384×384 para telas de alta densidade), em **WebP** (ou AVIF/PNG), com menos de 40 KB.
2. Gravar em `app/public/clay/<nome>.webp`, com o mesmo nome do ícone SVG que substitui (ex.: `lock.webp`).
3. Usar pela vaga `ClayMedia` (ou a prop `mediaSrc` do `Callout`, ou `iconSrc` do `Card`): `<Callout tone="secure" mediaSrc="/clay/lock.webp" …>`. O tipo `ClayAssetPath` só aceita `/clay/*.webp|png|avif`, então endereços externos nem compilam (a CSP também os bloquearia: `img-src 'self' data:`).
4. Se o arquivo faltar ou falhar, a vaga mostra o SVG clay. A tela nunca exibe imagem quebrada.
5. Licença: só imagens próprias ou com licença que permita uso comercial e modificação. Registrar origem e licença no PR.
6. Estilo: massinha fosca, luz suave do alto à esquerda, sombra de contato, sem contorno preto, sem brilho neon. Mesmas cores da paleta: amarelo `#FFC93C`, azul `#5B74F0`, coral `#FF7A5A`, menta `#4CC98A`, creme `#F4ECE0`.

### Movimento
- Animações curtas (150–250 ms), curva única `--ease-clay`. Anima só `transform`, `opacity`, `box-shadow` e cores, nunca largura, altura ou posição.
- Botão clay: afunda 2 px ao tocar. Sem "pulo" no hover, sem flutuar e sem animação em loop.
- Respeitar `prefers-reduced-motion`.

## Tom de voz (textos do app)
| Situação | Tom | Exemplo |
|---|---|---|
| Boas-vindas | Caloroso, direto | "Oi! Eu sou o <mascote>. Vamos te deixar pronto para o que você quer fazer?" |
| Segurança | Calmo, específico, sem jargão | "Sua chave fica só neste aparelho, cifrada. Ela vai direto para a Anthropic — nós não temos como vê-la." |
| Erro | Responsável, com saída | "Não consegui falar com a IA. Sua conexão caiu? Tente de novo." |
| Progresso | Celebra esforço | "3 dias seguidos! Constância é o superpoder do idioma." |
| Custos | Transparente | "Esta lição custou cerca de US$ 0,02 na sua conta da API." |

## Mensagens do "jabá" — o que podemos e não podemos prometer
| ✅ Podemos dizer (verdade verificável) | ❌ Não podemos dizer |
|---|---|
| "Grátis: você usa sua própria chave e paga só o que consumir, direto ao provedor." | "100% grátis" sem explicar o custo da API |
| "Sua chave fica só no seu aparelho — e o código aberto mostra isso." | "100% seguro", "impossível de hackear" |
| "Mostramos exatamente o que entendemos da sua fala, palavra por palavra — e avisamos quando não temos certeza." | "Precisão perfeita", "nunca erra" |
| "Sua trilha é montada para o seu objetivo. Vá pronto para o que você quer fazer." | "Fluente em 30 dias" |
| "Professor do seu jeito: gentil, equilibrado ou sem filtro." | "Professor humano", "certificado oficial" |
| "Nível estimado com base no CEFR." | "Certificação CEFR" |

## Estrutura do site institucional (F11)
1. **Herói:** mascote + "Aprenda inglês para o que você quer fazer — grátis, com a sua chave."
2. **Três pilares:** segura (chave no aparelho), precisa (escuta palavra por palavra), guiada pelo objetivo.
3. **Como funciona:** criar conta → colar a chave → conversar com o mascote.
4. **Transparência:** código aberto, "como protegemos sua chave", política de privacidade.
5. **Perguntas frequentes:** O que é uma chave de API? Quanto custa por mês? Minha assinatura do Claude serve? (resposta honesta + créditos de API em planos Max/Ultra/Team, com link oficial) · Funciona offline? · Meus dados?
6. **Chamada:** "Começar agora" → `app.<dominio>`.
7. Rodapé: privacidade, termos, exclusão de conta, segurança, GitHub.
