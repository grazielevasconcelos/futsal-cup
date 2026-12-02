# AGENTS.md

Instruções para agentes de código que trabalham neste repositório.

**Versão:** 2.4
**Data:** 27/11/2026
**Status:** Normativo
**Compatível com:** PRD v2.2 · SPEC v2.3

## Visão geral

Site público, estático e somente leitura da **Copa de Futsal Feminino Vila Mariana 2026**. A competição tem **3 times**, **6 partidas na fase classificatória em turno e returno**, **1 semifinal** e **1 final**, totalizando **8 partidas oficiais**.

A semifinal é disputada entre o **2º e o 3º colocado**, com **vantagem do empate para o 2º**. A final é disputada entre o **1º colocado** e a **vencedora da semifinal**, com **vantagem do empate para o 1º**. Empates encerram a partida no tempo normal: **não há prorrogação, pênaltis, shootout ou cobranças alternadas**. A 3ª colocada é a perdedora da semifinal; não há disputa de 3º lugar nem 4º lugar. Os dados são mantidos em uma fonte versionada e o site é publicado no GitHub Pages.

**Estado atual (27/11/2026):** a fase classificatória está em andamento; `g1` a `g4` estão concluídas, e `g5` e `g6` estão previstas para 01/12/2026. A semifinal e a final estão previstas para 03/12/2026. Nomes, resultados, elencos, horários e local são lidos de `data/2026/copa.yaml`; este arquivo não deve duplicar placares nem classificação. A stack, o schema, os algoritmos, os temas, o contrato visual, os testes e os comandos estão definidos na `SPEC.md`.

## Fontes de verdade

Leia antes de implementar qualquer mudança:

| Arquivo | Papel |
|---|---|
| `PRD.md` | Fonte de verdade de produto, regras da competição, validações e critérios de aceite. |
| `SPEC.md` | Especificação técnica normativa: stack, schema, algoritmos, validação, UI, testes, CI e deploy. |
| `AGENTS.md` | Restrições do repositório, design, acessibilidade, privacidade e testes. |
| `PLAN.md` / `TASKS.md` | Registros históricos de planejamento e execução; podem estar desatualizados e não definem o estado atual. |
| `docs/decisoes-v2.3.md` | Decisão de impressão A4/PDF pelo navegador. |
| `docs/decisoes-v2.2.md` | Registro do passe visual: tipografia, cards clicáveis, placar, times e pódio. |
| `docs/decisoes-v2.1.md` | Registro da decisão de tema claro/escuro e persistência local. |
| `docs/decisoes-v2.0.md` | Registro histórico das decisões da v2.0; não é normativo. |
| `docs/decisoes-v1.1.md` | Registro histórico das decisões da v1.1; não é normativo. |
| `docs/guia-atualizacao-mobile.md` | Guia operacional para registrar resultados pelo app do GitHub; leia antes de alterar dados. |
| `context.md` | Contexto original da organização; em caso de conflito, prevalece o PRD. |
| `README.md` | Visão geral, comandos e publicação. |
| `airbnb-design-design.md` | Referência visual não oficial (Airbnb DLS): princípios, tipografia, cores, espaçamento, raios, elevação e movimento. |
| `airbnb-design-tokens.css` | Tokens CSS da referência visual; valores indicativos, não canônicos. |

- Não invente requisitos que não estejam no PRD ou na SPEC.
- Se uma decisão de produto não estiver documentada, pergunte antes de assumir.
- Mudanças de regra exigem atualização do `PRD.md`, da `SPEC.md` e deste arquivo, se afetarem instruções para agentes.
- Os arquivos de design são referência visual, não fonte de verdade de produto. Em conflito, prevalecem o PRD, a SPEC, este AGENTS e os requisitos de acessibilidade.
- Mudanças de identidade visual ou de tokens exigem atualização da seção de design deste arquivo.

## Restrições inegociáveis

- **Nome público:** "Copa de Futsal Feminino Vila Mariana 2026". O nome da instituição (Sesc) **não pode aparecer** na interface pública, títulos, metadados ou textos exibidos ao público. Em documentação interna, é permitido.
- **Site estático:** publicação no GitHub Pages, sem backend próprio, sem banco de dados e sem login.
- **JavaScript no cliente:** exatamente um `<script>` inline por página, com `data-theme-script`, sem `src`, limitado a 1 KB gzip. Serve somente para ler/gravar `futsal-cup-theme` em `localStorage` e aplicar/alternar `data-theme`. O build falha se houver zero ou mais de um script. São proibidos JavaScript externo, frameworks, hidratação, chamadas de rede, analytics e cookies.
- **Somente leitura:** não existe área administrativa nem edição pelo site no MVP. A edição ocorre apenas na fonte de dados versionada.
- **Fonte única de dados:** times, jogadoras, partidas e eventos vêm de um único arquivo versionado. Não duplique dados no HTML nem edite resultados/classificação manualmente.
- **Exceção de dados agregados:** `defesasNormais` e `defesasPenalti` são totais informados pela organização por jogadora; ausência equivale a zero. Pontos de defesa e ranking são derivados; os totais não são vinculados a partidas nem validados contra eventos.
- **Identidade estável dos times:** preserve os IDs `ta`, `tb` e `tc`, os nomes-base “Time A/B/C” e as URLs derivadas dos IDs; nomes de exibição e logos são opcionais e editáveis. Exiba somente o nome de exibição quando informado, senão o nome-base.
- **Privacidade:** exibir apenas apelido, posição, time e estatísticas. Nunca nome completo, foto, contato, camisa ou data de nascimento.
- **Idioma:** português do Brasil em toda a interface e nos textos públicos.
- **Mobile-first e acessível:** WCAG 2.2 AA, tabelas semânticas, contraste adequado, navegação por teclado, foco visível e textos alternativos.
- **Fuso horário:** America/Sao_Paulo.
- **Sem segredos** no repositório público e sem analytics/cookies de rastreamento de terceiros.
- **Determinismo:** a mesma fonte de dados deve sempre produzir a mesma classificação e as mesmas estatísticas.

## Design e identidade visual

### Referências

Os arquivos `airbnb-design-design.md` e `airbnb-design-tokens.css` são uma referência visual **não oficial**, de terceiros (designsystems.one), baseada em material público sobre o Airbnb DLS.

- Não são documentação oficial da Airbnb e não implicam afiliação, endosso ou patrocínio. Preserve os cabeçalhos de autoria e atribuição.
- Os valores são **indicativos**, não canônicos. Em conflito, prevalecem o `PRD.md`, a `SPEC.md`, este `AGENTS.md` e os requisitos de acessibilidade.
- A referência é de uso interno na documentação, não de interface pública. Não publique os arquivos de referência como páginas do site; o `airbnb-design-design.md` não deve ir para o build.
- **Não importe `airbnb-design-tokens.css` integralmente no CSS publicado.** Crie `src/styles/tokens.css` com os valores necessários, renomeados para tokens do projeto e sem nomes de marca ou de fontes proprietárias. A referência permanece interna e não vai ao build.
- Não use logotipos, ícones proprietários ou o nome "Airbnb" de forma que sugira que o site é oficial, endossado ou afiliado. O nome público continua sendo "Copa de Futsal Feminino Vila Mariana 2026". Nomes internos de arquivos e tokens podem manter a referência para rastreabilidade.
- Não altere os valores dos arquivos de referência para adaptar o produto. Sobrescritas devem ser documentadas na SPEC.
- Na camada do projeto, prefira aliases semânticos (por exemplo, `--color-text`, `--color-text-muted`, `--color-surface`, `--color-accent`) mapeados para os valores da referência. Componentes devem consumir os aliases, não os nomes da marca.
- Toda cor, tipografia, espaçamento, raio, sombra e movimento deve vir dos tokens. Não repita valores hexadecimais ou medidas avulsas nos componentes; se precisar de um valor novo, crie um token do projeto e justifique.

### Tipografia

- `Airbnb Cereal` e `Circular` são fontes proprietárias. Não baixe, embuta ou auto-hospede esses arquivos sem licença. O layout deve funcionar com a pilha de fallback (`-apple-system`, `'Helvetica Neue'`, `sans-serif`) ou com uma alternativa aberta definida na SPEC.
- Use a escala: `display` 48/56, `heading-1` 32/36, `heading-2` 22/26, `body` 16/24 e `small` 14/18 (tamanho/entrelinha).
- Pesos previstos: 400, 500, 600 e 700. Não use pesos fora dessa faixa nem dependa de variantes que a fonte de fallback não tenha.
- Em telas, não crie passos de texto abaixo de 14px. `display` é para títulos curtos; em telas estreitas, prefira `heading-1` ou `heading-2`. A escala de impressão é definida separadamente pelos tokens de impressão.
- Preserve o par tamanho/entrelinha dos tokens; não ajuste a entrelinha isoladamente sem testar a leitura em mobile.
- Use `--tracking-display` (`-0.02em`) em display e `--tracking-heading` (`-0.01em`) em títulos; não aplique tracking negativo no corpo.
- Use `text-wrap: balance` em títulos e `text-wrap: pretty` em parágrafos. Números de placar, tabelas e estatísticas usam `tabular-nums`.
- O eyebrow do cabeçalho pode usar caixa alta curta com `--letter-spacing-badge`; não use caixa alta em blocos longos.

### Cores e contraste

- Texto, superfícies, bordas, acentos e foco devem ter aliases semânticos para os temas claro e escuro. O tema claro é o padrão; `data-theme="dark"` ativa o escuro.
- Todo par de texto e componente interativo deve cumprir WCAG AA no tema claro e no escuro: 4,5:1 para texto normal e 3:1 para texto grande e componentes de interface. Testes devem calcular os dois conjuntos de tokens.
- Acentos coral/pink são para texto grande (≥24px ou ≥19px em negrito), ícones ou elementos não textuais, salvo quando o par exato de tokens for validado para texto normal. Não use o gradiente atrás de texto ou tabelas.
- `--color-border` é uma hairline decorativa (1,4:1): não use como única indicação de foco, borda de campo ou estado.
- Não comunique estado (vitória/empate/derrota, classificação, cartão, suspensão, avanço por vantagem do empate) apenas por cor; use também texto, rótulo ou ícone.
- A referência visual interna fornece valores de tema claro. O tema escuro usa tokens semânticos do projeto documentados na SPEC; não altere os arquivos de referência.

### Espaçamento, forma e movimento

- Base de 8px: use `--space-1` a `--space-6` (8, 16, 24, 32, 48 e 64px). Evite valores intermediários arbitrários.
- Raios: `--radius-small` (8px), `--radius-card` (12px) e `--radius-pill` (9999px). Use `--radius-card` em cards de partidas, times, jogadoras e estatísticas.
- Elevação: `--shadow-card` para cards e `--shadow-floating` para elementos sobrepostos. Não crie sombras fora dos tokens.
- Movimento: use `--motion-default` (250ms) em transições discretas e respeite `prefers-reduced-motion: reduce`. Não anime conteúdo essencial nem use movimento para transmitir informação. Não adicione novas animações de `transform` em conteúdo ou cards; transformações existentes do skip link e dos chevrons são exceções. Feedback de toque pode usar cor, borda ou sombra, sem `transform`. A troca de tema não anima cores de superfície.
- Impressão: `src/styles/print.css` é importado por último; use A4 retrato, tema claro e os tokens de impressão. Não adicione `window.print()`, diálogos ou JavaScript de impressão. O guia estático usa `<details>` no rodapé.
- Cabeçalhos de página usam uma barra de gradiente decorativa de `--accent-bar-width` × `--accent-bar-height`, sem texto sobreposto.
- Cards de partida e de time são clicáveis na área inteira: o link do título cobre o card com `::after` e o foco aparece no card. Não aninhe outros controles.
- Logos usam `--team-logo-size` (5rem) nos cards e `--team-logo-size-lg` (12rem) no cabeçalho do time em telas ≥768px. Em identificações visuais, o escudo fica à direita do nome; sem brasão cadastrado, exiba o escudo vazio genérico local. Em contextos compactos, use `--space-3`.
- Estatísticas coletivas ficam em 2 colunas; atalhos usam `auto-fit` com `--shortcut-min` e no máximo 3 colunas.
- Badges usam `--radius-pill`, padding horizontal `--space-2` e `--letter-spacing-badge`; não fixe altura.
- Estados vazios usam borda tracejada com acento em `border-inline-start`; o último parágrafo não tem margem.

### Adaptação ao produto

- O DLS é otimizado para fotografia e produtos de viagem. Este site é orientado a dados e não exibe fotos de jogadoras (privacidade e desempenho em 4G).
- Adapte a intenção, não clone: aproveite a paleta coral/pink, a tipografia arredondada, o espaçamento generoso e os cards de 12px; priorize a leitura de tabelas, resultados e estatísticas.
- Não exiba fotos de jogadoras. Evite imagens de pessoas reais; prefira composição tipográfica, cor e ícones discretos. Imagens decorativas, se existirem, devem ser leves, licenciadas, com `alt` adequado e sem marcas da Airbnb.
- Logos fornecidos pela organização para representar os times podem ser publicados como assets locais após confirmação de autorização; use campos opcionais na fonte de dados, sem imagens remotas. Mantenha apenas assets otimizados e referenciados em `public/images/`; originais e screenshots não devem ser adicionados ao repositório. Logos ficam em `/images/times/<slug>.{png,jpg,jpeg,webp}` e têm limite de 200 KB cada; remova metadados EXIF antes de publicar. O selo oficial da Copa de 2026 é a exceção de identidade visual: use apenas `public/images/brand/copa-vila-mariana-2026.webp`, com fundo transparente, limite de 120 KB e sem duplicá-lo em páginas de dados. Não publique fotos de pessoas nem imagens remotas.
- Não use o gradiente coral→pink em grandes áreas ou atrás de tabelas; reserve-o para pequenos acentos.
- Não sacrifique densidade, contraste ou clareza para reproduzir o estilo. Em dúvida, acessibilidade e legibilidade vencem.
- A fase final deve indicar textualmente a vantagem do empate e quem avançou ou foi campeã em caso de empate; não use apenas cor ou posição na tabela.
- Não há card de amistoso, disputa de 3º lugar ou pênaltis. A 3ª colocada é a perdedora da semifinal e deve ser rotulada como “3ª colocada”.

### Acessibilidade visual

- Garanta foco visível com contraste de pelo menos 3:1 contra o fundo e o entorno; não remova `outline` sem substituto equivalente.
- Use tabelas semânticas com `caption`, `th` e `scope`; não use tabelas apenas para layout. Tabelas largas podem rolar dentro de um contêiner focável e rotulado, mas a página não deve ter overflow horizontal em 320px.
- Em cards clicáveis, o link do título é o único controle e seu texto é o nome acessível; o foco é desenhado no card. Não coloque links ou botões aninhados.
- Barra de gradiente e chevrons são decorativos (CSS sem texto) e não entram na árvore acessível.
- O painel visual do placar mantém o texto acessível completo em `.visually-hidden`; não dependa do número visual nem da cor.
- Ícones informativos precisam de texto alternativo; ícones decorativos devem usar `aria-hidden="true"`.
- Respeite zoom de 200% e navegação por teclado sem perda de conteúdo ou funcionalidade.

## Regras da competição que o código deve garantir

### Formato

- **3 times:** TA, TB e TC.
- Fase classificatória em **turno e returno**: 6 partidas. Cada time joga 4 partidas e cada par tem um jogo em casa para cada lado.
- Vitória = 3 pontos, empate = 1, derrota = 0 na fase classificatória.
- **Semifinal:** **2º x 3º**, partida única; o 2º tem vantagem do empate e mando de campo.
- **Final:** **1º x vencedora da semifinal**, partida única; o 1º tem vantagem do empate e mando de campo.
- Empate encerra a partida no tempo normal; **não há prorrogação, pênaltis ou shootout**. Na semifinal, o empate classifica o 2º; na final, o empate dá o título ao 1º.
- **3ª colocada:** é a perdedora da semifinal. **Não há 3º x 4º, disputa de 3º lugar nem 4º lugar.**
- Pódio de três posições: campeã, vice-campeã e 3ª colocada.
- **8 partidas oficiais:** `g1`…`g6`, `semi` e `final`.
- W.O. é permitido na semifinal e na final e prevalece sobre a vantagem do empate.

### Desempate (nesta ordem)

1. **Confronto direto**, somente quando exatamente dois times estão empatados em pontos.
   - Soma dos pontos dos **dois jogos** entre eles.
   - Se a soma empatar, **saldo agregado** dos dois jogos.
   - Se o saldo agregado empatar, passa ao próximo critério.
   - Só vale se os **dois jogos** estiverem `finished`; se um não estiver, o confronto direto é ignorado.
   - W.O. conta como 3x0.
2. Número de vitórias.
3. Saldo de gols (gols pró − gols contra).
4. Gols pró.
5. Menos gols contra.
6. Pontos disciplinares (menor é melhor): amarelo = 1; vermelho = 3; **segundo amarelo no mesmo jogo = 3 pontos no total**, sem somar outro amarelo.
7. Sorteio, com a ordem final registrada manualmente na fonte de dados em `drawOrder`.

Com 3 ou mais times empatados, o confronto direto **não** é aplicado até que o grupo se reduza a dois. A classificação considera apenas as 6 partidas de grupo; a semifinal e a final não alteram posições.

### Elenco

- Efeito da quantidade de jogadoras ativas:

  | Situação | Efeito |
  |---|---|
  | Mais de 9 ativas | Bloqueia a validação (`VAL-009`). |
  | Menos de 7 ativas | Aviso de build (`VAL-W01`), sem bloquear a publicação. |
  | Menos de 5 ativas | Badge público “Elenco em formação”. |
  | 5 a 6 ativas | Apenas aviso de build; sem badge público. |
  | 7 a 9 ativas | Faixa alvo. |

- `leftAt` remove a jogadora do elenco ativo, preserva o histórico e libera a vaga; o limite é de 9 ativas simultâneas.
- Apelido obrigatório e único dentro do time; pode repetir entre times.
- Posição opcional (goleira ou linha); time obrigatório.
- IDs de jogadora são únicos na edição e não podem ser reutilizados; a mesma jogadora não pode estar em dois times.
- Inclusão de novas jogadoras é permitida até 9 ativas, antes da partida em que ela atuará; elegibilidade a partir da próxima partida, sem eventos retroativos.
- Jogadora que já atuou não pode trocar de time nesta edição.
- Remover jogadora do elenco ativo não apaga seu histórico.
- O mínimo de 3 em quadra é regra de jogo, não de elenco; o site não detecta jogadoras em quadra.

### Partida, gols e assistências

- Placar é **derivado dos gols registrados**; não existe placar digitado separadamente.
- Gol normal e pênalti no tempo normal contam para placar e artilharia.
- Gol contra é vinculado à jogadora que marcou contra, conta para o time adversário e **não** entra na artilharia dela; não tem assistência.
- Assistência é opcional, do mesmo time da marcadora e diferente dela; é proibida em pênalti e em gol contra.
- Minuto de gol, assistência e cartão é opcional.
- Gols, assistências e cartões da semifinal e da final contam para as estatísticas individuais.
- Não há disputa de pênaltis, shootout ou gols de shootout.
- Só pode haver evento vinculado a jogadora do elenco do time naquela partida e elegível no início dela.
- Status: `scheduled`, `finished` e `postponed`; `date` obrigatória; `startsAt` opcional em `scheduled`, obrigatório em `finished`; `postponed` sem eventos nem W.O.

### Defesas agregadas

- Defesas normais e de pênalti no tempo normal são acumulados agregados; peso 1 e 4, respectivamente.
- Jogadoras de linha podem constar sem mudar sua posição cadastrada. Os totais não são vinculados a partidas.

### Cartões e suspensão

- Segundo amarelo no mesmo jogo gera vermelho.
- Vermelho (direto ou por segundo amarelo) suspende a jogadora da **próxima partida real do time**, considerando o chaveamento:
  - o 1º colocado não disputa a semifinal; seu próximo jogo após o grupo é a final;
  - o 2º e o 3º disputam a semifinal; vermelho na última partida de grupo é cumprido na semifinal;
  - vermelho na semifinal é cumprido na final se o time avançar; se for eliminado, não há partida seguinte;
  - vermelho na final não tem efeito.
- Não há suspensão por acúmulo de amarelos.
- Jogadora suspensa não pode ter eventos na partida que não pode disputar; o sistema deve alertar e bloquear.
- Cartões na semifinal e na final contam para estatísticas e suspensão, mas não para a classificação.
- Cartões de W.O. contam, exceto `no_show`, que não tem eventos.

### Fase final

- Semifinal **2º x 3º**; o 2º tem vantagem do empate.
- Final **1º x vencedora da semifinal**; o 1º tem vantagem do empate.
- `semifinalists` é o snapshot `[2º, 3º]`; a ordem define mando e vantagem.
- `finalists` é o snapshot `[1º, vencedora da semifinal]`; a ordem define mando e vantagem.
- `semifinalists` é nulo enquanto o grupo não termina; `finalists` é nulo enquanto a semifinal não termina.
- Empate na semifinal classifica o 2º; empate na final dá o título ao 1º.
- W.O. na semifinal ou na final define o vencedor administrativo e prevalece sobre a vantagem.
- A 3ª colocada é a perdedora da semifinal; não há partida de 3º lugar.
- Se uma correção após a semifinal mudar os semifinalistas, o build falha listando antigos/novos e exige reconciliação e explicação em `notices`.
- Se uma correção após a final mudar os finalistas, o build falha listando antigos/novos e exige atualização de `finalists` e explicação em `notices`.

### Calendário

| Data | Horários, local e partidas |
|---|---|
| 24/11/2026 | 18h45 — g1; 19h20 — g2 |
| 26/11/2026 | 18h45 — g3; 19h20 — g4 |
| 01/12/2026 | 18h45 — g5; 19h20 — g6 |
| 03/12/2026 | 18h45 — semifinal; 19h20 — final |

- Cada time joga duas vezes em 24/11, 26/11 e 01/12; os horários devem ser distintos e respeitar a ordem canônica g1 → g2 → g3 → g4 → g5 → g6 → semifinal → final. A semifinal e a final acontecem no mesmo dia (03/12), com horários distintos, a semifinal primeiro.
- Os jogos estão previstos para o 7º andar. Nomes de exibição, horários e local devem ser lidos de `data/2026/copa.yaml`, não fixados no código nem duplicados neste documento. A tabela acima resume o calendário confirmado na fonte; alterações e remarcações reais são registradas somente no YAML.
- Se uma partida for adiada, a organização atualiza `status` para `postponed`, ajusta `date`/`startsAt` e, quando remarcar, volta para `scheduled`.

### W.O. e retirada de time

- W.O. é manual, com placar fixo **3x0** para o vencedor.
- Motivos: `no_show`, `insufficient_players` ou `withdrawal`.
- Sem gols ou assistências fictícios.
- Cartões são permitidos em `insufficient_players`/`withdrawal`; `no_show` não tem eventos.
- O W.O. é permitido na fase classificatória, na semifinal e na final.
- Na semifinal e na final, o vencedor administrativo avança ou conquista o título; o W.O. prevalece sobre a vantagem do empate.
- O site não detecta ausência nem automatiza retirada de time; a organização registra um W.O. por partida restante.

## Validação obrigatória dos dados

A publicação deve ser bloqueada com mensagem clara quando houver:

- quantidade de times diferente de 3 na edição 2026;
- conjunto de partidas diferente de `g1`…`g6` + `semi` + `final`;
- confrontos de grupo diferentes dos seis do turno e returno, time repetido, time contra si mesmo ou par sem os dois jogos;
- time com mais de 9 jogadoras ativas simultaneamente ou apelido repetido dentro do time;
- jogadora em dois times;
- evento referenciando jogadora fora do elenco do time na partida ou inelegível;
- assistência de jogadora de outro time, igual à marcadora, em pênalti ou em gol contra;
- gol contra com assistência;
- placar materializado ou incompatível com os gols registrados;
- semifinal sem o confronto 2º x 3º conforme a classificação;
- final sem o confronto 1º x vencedora da semifinal conforme a classificação e o resultado da semifinal;
- `semifinalists` divergente da classificação ou ausente quando o grupo termina; divergência após a semifinal bloqueia o build;
- `finalists` divergente do esperado ou ausente quando a semifinal termina; divergência após a final bloqueia o build;
- `drawOrder` inválido ou ausente quando o sorteio é necessário;
- evento de jogadora suspensa na partida em que está suspensa, considerando o caminho do time no chaveamento e a ausência de semifinal para o 1º colocado;
- data/hora inválida ou referência a time, jogadora, partida ou aviso inexistente;
- W.O. inválido (não `finished`, vencedor fora dos participantes, motivo inválido, gols/assistências, shootout ou amistoso);
- campo de partida de shootout ou de amistoso;
- campo de privacidade proibido (nome completo, foto, contato, camisa, data de nascimento, telefone, e-mail, endereço ou redes sociais).

O catálogo completo de códigos `VAL-*` e `VAL-W*` está na `SPEC.md` §8.

## Diretrizes de implementação

- Antes de alterar `data/2026/copa.yaml`, leia `docs/guia-atualizacao-mobile.md`. Edite somente esse arquivo de dados; faça um jogo por commit, nunca digite placar e registre eventos em ordem cronológica. Use apenas IDs `p-XXX` existentes, sem reutilização. `finished` exige `startsAt`; `postponed` não pode ter eventos nem W.O. Não altere `semi`, `final`, `semifinalists` ou `finalists` antes do fim da fase classificatória. Rode `npm run validate` e exija zero erros. `COPA_DATA_FILE` é exclusivo do build de teste/E2E e nunca deve ser definido no build de produção.
- O fluxo de publicação usa o workflow `.github/workflows/deploy.yml`: push em `main` executa validação, checagem, testes, build e E2E antes do deploy ao GitHub Pages. A URL pública é `https://grazielevasconcelos.github.io/futsal-cup/`. Falha de validação mantém a versão anterior publicada; rollback é feito com `git revert` e push em `main`. Não há preview de PR, domínio próprio nem deploy fora de `main`.
- Ambiente normativo: Node 26.x e npm 11.x; instalar dependências com `npm ci`. `SOURCE_DATE_EPOCH` fixa o instante do build; `COPA_DATA_FILE` só pode ser usado nos testes/build E2E; `CI` detecta execução em CI; `GITHUB_STEP_SUMMARY` recebe o resumo do Actions; `PLAYWRIGHT_WEBKIT=1` habilita WebKit localmente.
- Contrato de build, verificado por `scripts/check-build.ts`:
  - Rotas obrigatórias: `/`, `/404.html`, `/jogos/`, `/jogos/{g1,g2,g3,g4,g5,g6,semi,final}/`, `/classificacao/`, `/times/`, `/times/{ta,tb,tc}/`, `/estatisticas/` e `/fase-final/`.
  - A base é `/futsal-cup/`; use `withBase()` de `src/lib/site.ts` para URLs internas. Não fixe links absolutos sem a base. Links internos precisam resolver para arquivos em `dist/`.
  - Cada página contém exatamente um script inline de tema, conforme as restrições acima; JavaScript externo é proibido.
  - HTML: até 60 KB gzip por página. CSS: até 30 KB gzip por arquivo.
  - Imagens raster permitidas no build: `images/times/*.{png,jpg,jpeg,webp}` e `images/brand/copa-vila-mariana-2026.webp`. Cada logo pode ter até 200 KB; a marca, até 120 KB.
  - Cada página tem título e descrição únicos; a descrição tem 50–160 caracteres. Páginas comuns exigem canonical e metadados Open Graph (`og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`), sem `og:image`. A página 404 exige `noindex` e não pode ter canonical nem Open Graph.
  - São proibidos no HTML/CSS publicado: `sesc`, `airbnb`, `@font-face`, `amistoso`, `shootout`, `disputa de pênaltis` e `prorrogação`. `regulamento` é proibido no HTML e nas rotas. Também são proibidos fontes proprietárias ou arquivos `.woff`, `.woff2`, `.ttf`, `.otf` e `.eot`, famílias `Cereal`/`Circular`, IDs `p-XXX` no HTML e links `mailto:`/`tel:`.
  - Rotas proibidas: regulamento, `/jogos/terceiro/` e `/times/td/`.
- Assets públicos: mantenha somente arquivos otimizados, autorizados e referenciados pela fonte pública; imagens de origem e screenshots não devem ser versionados. Logos adjacentes ao nome do time são decorativos: use `alt=""` e `aria-hidden="true"`.
- Isole as regras de negócio (pontuação, desempate, cartões, suspensões, placar, artilharia, defesas, estatísticas coletivas, semifinalistas, finalistas e pódio) em funções puras e testáveis.
- Derive classificação e estatísticas de partidas a partir dos eventos. Exceção: os únicos acumulados manuais permitidos são `defesasNormais` e `defesasPenalti`; derive deles `pontosDefesa` e o ranking, sem os associar a partidas.
- A página de Estatísticas exibe “Defesas” após Assistências, apenas para atletas com totais positivos; posição compartilhada em empate, com numeração de competição (1, 2, 2, 4). Não duplicar em Início, elencos, jogos ou estatísticas coletivas.
- `buildTeamStats` agrega grupo + semifinal + final; V/E/D usam o tempo normal, uma semifinal ou final empatada conta como empate; não há campanha de pênaltis; o placar e a vantagem do empate são informações separadas.
- A fonte de dados deve ser legível por humanos e ter formato validado antes do build.
- O build de produção usa somente `data/2026/copa.yaml`; fixtures em `tests/fixtures/` alimentam apenas testes e o `dist-test/` do E2E, nunca o `dist/` publicado.
- Evite dependências desnecessárias; o site precisa carregar rápido em 4G.
- Preserve a estrutura preparada para edições futuras, mas exiba apenas 2026.
- Aplique os tokens de design antes dos estilos de componentes; não codifique cores, tamanhos, espaçamentos ou sombras diretamente.
- Valide contraste, foco e comportamento em mobile em toda alteração de UI; a referência visual não substitui os testes de acessibilidade.
- Não inclua o nome da instituição nem marcas da Airbnb em textos ou assets visuais públicos (logotipos, imagens, favicon, metadados, Open Graph); revise títulos, metadados, `alt`, favicon, imagens, Open Graph, rodapé e mensagens. Nomes internos de arquivos e tokens são permitidos.
- Não adicione JavaScript além do script de tema permitido; não adicione analytics, cookies de terceiros ou chamadas de rede.
- Use Conventional Commits em todos os commits.

## Commits

Siga o padrão **Conventional Commits** em todos os commits:

```text
<tipo>(<escopo opcional>): <descrição curta no imperativo>
```

Tipos mais usados:

| Tipo | Uso |
|---|---|
| `feat` | Nova funcionalidade. |
| `fix` | Correção de bug. |
| `docs` | Alteração apenas em documentação. |
| `style` | Formatação sem mudança de comportamento. |
| `refactor` | Refatoração sem nova funcionalidade ou correção. |
| `test` | Criação ou ajuste de testes. |
| `perf` | Melhoria de performance. |
| `build` | Mudanças no build ou dependências. |
| `ci` | Mudanças em configuração de CI/publicação. |
| `chore` | Tarefas auxiliares sem impacto no produto. |

Exemplos:

```text
feat(classificacao): aplica critérios de desempate
fix(dados): bloqueia evento de jogadora suspensa
docs: atualiza instruções de publicação
chore: configura deploy no GitHub Pages
```

- Use descrição curta, no imperativo, em português do Brasil.
- Use escopo quando ajudar a identificar a área afetada (por exemplo, `classificacao`, `estatisticas`, `dados`, `ui`, `design`, `publicacao`).
- Mudanças incompatíveis devem usar `!` após o tipo/escopo e um rodapé `BREAKING CHANGE:` explicando o impacto.
- **Exceção conhecida:** commits feitos pelo app do GitHub podem não permitir seguir o padrão. Nesses casos, a limitação é aceita, mas a recomendação prevalece: sempre que a mensagem puder ser controlada (commits locais, PRs, squash etc.), use Conventional Commits.

## Testes mínimos esperados

- Pontuação 3/1/0 e ordenação da classificação.
- Desempate entre dois times, incluindo confronto direto de dois jogos com pontos empatados e saldo agregado.
- Confronto direto ignorado quando um dos dois jogos não está `finished`.
- Desempate com 3+ times e reaplicação do confronto direto ao reduzir para dois.
- Pontos disciplinares, incluindo segundo amarelo (3 pontos).
- Suspensão automática e bloqueio de eventos, incluindo:
  - 1º colocado sem semifinal, com vermelho no último jogo de grupo cumprido na final;
  - vermelho na semifinal cumprido na final apenas se o time avançar;
  - vermelho na final sem partida seguinte.
- Gol contra, assistência opcional e pênalti no tempo normal contando para placar e artilharia (sem assistência).
- Estatísticas coletivas: grupo + semifinal + final; empate na semifinal/final conta como empate em V/E/D; GP/GC/SG incluem as 8 partidas; sem colunas de shootout.
- Defesas: schema aceita totais inteiros não negativos com ausência igual a zero; pontuação normal + 4×pênalti; ranking filtra zeros e compartilha posição em empate.
- Simetria dos confrontos: cada par tem um jogo em casa para cada lado; `g4` é `tb x ta`.
- Semifinal 2º x 3º e vantagem do empate para o 2º.
- Final 1º x vencedora da semifinal e vantagem do empate para o 1º.
- Vitória administrativa por W.O. na semifinal e na final, inclusive quando o vencedor é o visitante.
- Definição de 3ª colocada como perdedora da semifinal, sem 4º lugar.
- `semifinalists`, `finalists`, `drawOrder` e `notices`.
- Correção que muda semifinalistas após a semifinal e finalistas após a final bloqueia o build com antigos/novos.
- Ausência de amistoso, shootout e disputa de pênaltis em dados, UI e build.
- Todas as validações de dados listadas acima.
- Contraste WCAG AA dos pares de cor usados em texto e componentes interativos.
- Foco visível e navegação por teclado nos componentes interativos.
- Ausência de informação transmitida apenas por cor.
- Respeito a `prefers-reduced-motion`.
- Impressão A4/PDF em tema claro, tabelas sem corte, cabeçalhos repetidos e guia de impressão nativo por teclado.
- Layout sem overflow horizontal da página em 320px; tabelas largas com rolagem acessível.
- Tokens de tracking, atalhos, logos e barra de gradiente definidos e documentados.
- Cards de partida e de time clicáveis na área inteira, com o título como nome acessível e foco no card.
- Painel de placar com texto acessível completo e números tabulares.
- Cabeçalho de time horizontal, logo menor nos cards e estatísticas em 2 colunas.
- Pódio com a campeã destacada e sem seção duplicada na Início.
- Nenhuma nova animação de `transform` em conteúdo ou cards; skip link e chevrons existentes são exceções.
- `airbnb-design-design.md` fora do build e ausência de arquivos das fontes proprietárias `Airbnb Cereal` e `Circular`.
- Textos e metadados públicos sem o nome da instituição ou marcas da Airbnb.
- Exatamente um script inline autorizado de tema por página e ausência de JavaScript externo no `dist/`.
- Card da final antes da semifinal com o 1º colocado e “Vencedora da semifinal”, sem “Confrontos a definir”.

## Comandos

Comandos definidos na `SPEC.md` §12.7. Use apenas comandos reais e verificáveis do projeto; nunca documente comandos que não funcionam.

| Comando | O que faz | Quando usar |
|---|---|---|
| `npm ci` | Instala exatamente o lockfile. | Setup local/CI. |
| `npm run dev` | Servidor Astro de desenvolvimento. | UI local. |
| `npm run validate` | Valida `data/2026/copa.yaml` e imprime erros/avisos. | Antes de commit. |
| `npm run check` | `astro check` (TypeScript + Astro). | Antes de commit/CI. |
| `npm test` | Vitest (unitários + dados). | Antes de commit/CI. |
| `npm run build` | Gera `dist/` estático com a fonte pública. | Publicação local/CI. |
| `npm run build:test` | Gera `dist-test/` com a fixture concluída, sem tocar em `dist/`. | E2E local/CI. |
| `npm run preview` | Serve `dist/` em `localhost:4321/futsal-cup/`. | Conferência local. |
| `npm run preview:test` | Serve `dist-test/` em `localhost:4322/futsal-cup/`. | E2E local. |
| `npm run test:build` | Varre `dist/` (rotas, JS, termos, orçamento). | Após build de produção. |
| `npm run test:e2e` | Playwright + axe sobre `dist-test/`. | Após build de teste. |
| `npm run verify` | Sequência completa local. | Antes de PR/publicação. |
| `npx playwright install --with-deps chromium firefox webkit` | Instala os navegadores de teste. | Setup do E2E. |
