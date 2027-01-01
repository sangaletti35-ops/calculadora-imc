# Evolução do projeto

## 01 · Estrutura inicial

Criei a página HTML e conectei os arquivos de estilo e de script. Antes de montar o formulário, usei dois testes simples para conferir os caminhos dos arquivos.

| Arquivo | Resultado esperado |
| --- | --- |
| [styles.css](../src/css/styles.css) | O título “teste” aparece em vermelho. |
| [scripts.js](../src/js/scripts.js) | A mensagem `teste` aparece no console do navegador. |

O atributo `defer` permite baixar o script enquanto o navegador lê o HTML e executá-lo depois que a página foi analisada.

![Título teste em vermelho sobre fundo branco](imagens/01-estrutura-inicial.png)

[Ver código desta etapa · fb04350](https://github.com/sangaletti35-ops/calculadora-imc/tree/fb043504c2f6eef89af53b9b4ccc53b010448b1c/src)

## 02 · Campos de altura e peso

Adicionei ao [formulário](../src/index.html) os campos de altura em metros e peso em quilogramas. Cada rótulo usa `for` com o mesmo valor do `id` do campo. Assim, clicar no rótulo leva o cursor ao campo correspondente.

O peso aparecia na tela, mas estava fora do formulário. Agrupei os dois campos em `form-inputs`, cada um em sua própria `div` com a classe `form-control`.

No [CSS](../src/css/styles.css), defini a fonte Lato, zerei as margens e os espaçamentos internos e usei `border-box` para incluir bordas e preenchimento nas dimensões dos elementos.

![Formulário com campos de altura em metros e peso em quilogramas](imagens/02-formulario.png)

[Ver código desta etapa · 27cf3fe](https://github.com/sangaletti35-ops/calculadora-imc/tree/27cf3feeeea691a1eb9dd2c75f6a2955ce4eea11/src)

## 03 · Botões e área de resultado

Adicionei os botões **Calcular IMC**, **Limpar** e **Voltar**. O botão Limpar usa `type="reset"` para restaurar os campos sem enviar o formulário.

Reservei dois elementos `<span>` para exibir o IMC e a categoria. Também preparei o cabeçalho da tabela de classificações.

Durante o teste, o navegador exibiu parte do HTML como texto. A causa foi o espaço entre `<` e `p`. A abertura correta é `<p id="imc-result">`.

![Calculadora com os botões Calcular IMC, Limpar e Voltar, área de resultado e cabeçalho da tabela](imagens/03-html-completo.png)

[Ver código desta etapa · 26106fe](https://github.com/sangaletti35-ops/calculadora-imc/tree/26106fe4116f5d32335b43e0bd3334b30b53a32e/src)

## 04 · Estilização do corpo da página com CSS

No [CSS](../src/css/styles.css), defini o fundo azul-escuro (`#090e22`) e apliquei `display: flex` ao `body`. Com `min-height: 100vh`, o corpo ocupa pelo menos a altura da janela. Assim, `justify-content: center` centraliza a calculadora na horizontal e `align-items: center` na vertical.

No primeiro teste, o texto ficou quase invisível. O navegador ignorou `color: write` porque `write` não é uma cor válida em CSS. Ao corrigir para `color: white`, o texto ficou branco e ganhou contraste com o fundo.

| Antes da correção | Após a correção |
| --- | --- |
| ![Texto escuro sobre fundo azul-escuro](imagens/04-antes.png) | ![Calculadora centralizada com texto branco sobre fundo azul-escuro](imagens/04-estilizacao.png) |

## 05 · Exibição inicial do formulário

Ao abrir a página, o usuário vê os campos de altura e peso e os botões **Calcular IMC** e **Limpar**.

No [HTML](../src/index.html), apliquei a classe `hide` à área de resultado (`#result-container`). No [CSS](../src/css/styles.css), a regra `display: none !important` oculta essa área e libera o espaço que ela ocupava. Assim, o formulário fica centralizado.

![Tela inicial da calculadora com os campos de altura e peso e os botões Calcular IMC e Limpar](imagens/05-formulario-inicial.png)

## 06 · Estilização do contêiner da calculadora

No [CSS](../src/css/styles.css), defini a largura e a altura mínimas de `.container` em `400px`. O fundo `#1d1e33` destaca a calculadora sobre o azul mais escuro da página. O `padding: 2rem` cria espaço entre as bordas do contêiner e o conteúdo.

![Formulário de IMC dentro de um painel quadrado centralizado sobre o fundo azul-escuro](imagens/06-container.png)

## 07 · Organização dos campos com Flexbox

Apliquei `display: flex` e `flex-direction: column` a cada grupo `.form-control`. Os rótulos de altura e peso ficaram acima dos campos, que passaram a ocupar a largura disponível. A margem inferior de `1rem` separa os grupos.

![Formulário com os rótulos de altura e peso acima dos campos de entrada](imagens/07-campos-formulario.png)

**Ponto de revisão.** Nesta versão, o título ficou à esquerda. Ao comparar o [CSS](../src/css/styles.css) com o [HTML](../src/index.html), identifiquei dois seletores que ainda precisam de ajuste.

| Seletor no CSS | Seletor correspondente ao HTML |
| --- | --- |
| `#calc-container h2` | `.container h1` |
| `.form-input` | `.form-inputs` |

## 08 · Estilização dos campos e botões

Destaquei os rótulos de altura e peso em negrito e aumentei o espaço interno dos campos com `padding`. No [formulário](../src/index.html), troquei o texto do botão **Calcular IMC** por **Ver Resultado**.

No [CSS](../src/css/styles.css), usei Flexbox para colocar **Ver Resultado** e **Limpar** lado a lado. Os botões dividem o espaço disponível em partes iguais, com `1rem` entre eles. Ao passar o cursor sobre um botão, a opacidade aumenta de 90% para 100%.

![Formulário com campos brancos maiores e botões vermelhos Ver Resultado e Limpar lado a lado](imagens/08-formulario-botoes.png)

## 09 · Imagem de fundo e enquadramento

Escolhi uma imagem gerada por IA com os atletas nas laterais para deixar o centro livre para o formulário. Separei os estilos de fundo em [background.css](../src/css/background.css) e carreguei esse arquivo no HTML depois de `styles.css`.

O navegador resolve o caminho `../imagens/background.png` a partir da pasta do CSS. O trecho `../` volta de `src/css` para `src`, onde fica a pasta `imagens`.

### Testes na mesma janela de 1365 × 643 pixels

| `contain` com `center` | `cover` com `center` |
| --- | --- |
| ![Atletas de corpo inteiro com faixas nas laterais](imagens/09-contain.png) | ![Fundo preenchido com corte na parte superior da cabeça do atleta](imagens/09-center.png) |
| A imagem inteira coube na janela, mas sobraram faixas laterais. | A imagem preencheu a janela, mas o corte atingiu os rostos. |

### Escolha final

Mantive `background-size: cover` e usei `background-position: center top`. Nessa janela, o corte passou para a parte inferior da imagem e os rostos ficaram visíveis.

![Calculadora entre os atletas com o fundo alinhado ao topo e os rostos visíveis](imagens/09-top.png)

## 10 · Tabela de classificação gerada com JavaScript

Organizei as cinco faixas da aula em um array de objetos chamado `data`. Cada objeto reúne os limites da faixa e os três valores exibidos na tabela.

Ao carregar a página, o [JavaScript](../src/js/scripts.js) localiza o contêiner `.imc-table` com `querySelector` e chama `createTable(data)`. A função monta a tabela em três passos.

1. Percorre os objetos com `forEach`.
2. Para cada objeto, cria uma linha e três parágrafos com `createElement`. Preenche cada coluna com `innerText`.
3. Usa `appendChild` para inserir os parágrafos na linha e a linha na tabela.

O [HTML](../src/index.html) contém o cabeçalho. O [CSS da tabela](../src/css/table.css) alinha as colunas com Flexbox. No teste com o Edge, o JavaScript gerou cinco linhas com três valores em cada uma.

![Teste com o formulário e as cinco linhas geradas pelo JavaScript](imagens/10-tabela-javascript.png)

A captura mostra a tabela visível durante o teste. Na tela inicial, a classe `hide` mantém a área de resultado oculta. A coluna “Obesidade” reproduz códigos didáticos da aula, sem significado clínico.

## 11 · Transição entre telas e mensagem de resultado

Ao selecionar **Ver resultado**, o JavaScript calcula o IMC e mostra o valor com uma casa decimal e a categoria correspondente. A função `showOrHideResults()` alterna a classe `hide` entre o formulário e o resultado sem recarregar a página.

| Altura de 1,75 m e peso de 80 kg | IMC de 26,1 e categoria “Sobrepeso” |
| --- | --- |
| ![Formulário preenchido](imagens/11-formulario.png) | ![Mensagem de resultado e tabela de classificação](imagens/11-resultado.png) |

**Voltar** mantém os valores e posiciona o cursor no campo de altura. **Limpar** apaga os dois campos. Se algum campo estiver vazio ou com valor zero, a calculadora exibe um aviso e mantém o formulário aberto.

## 12 · Cores por classificação

O JavaScript usa `switch` para escolher a cor do nome da categoria a cada cálculo. Magreza aparece em cinza, Normal em verde, Sobrepeso em amarelo, Obesidade em vermelho e Obesidade grave em vermelho escuro.

O CSS destaca o valor do IMC em negrito e ajusta o espaçamento entre a mensagem e a tabela.

![Exemplo com IMC de 33,5 e a categoria Obesidade em vermelho](imagens/12-cores-classificacao.png)

## 13 · Versão para celular

O painel tinha largura mínima de 400 px. Em telas menores, parte da calculadora ficava fora da tela.

1. Criei o [mobile.css](../src/css/mobile.css) e usei `@media` para aplicar os ajustes em telas de até 500 px de largura.
2. Retirei a largura mínima de 400 px, fiz o painel ocupar toda a tela e removi a imagem de fundo.
3. Adicionei ícones aos campos e usei Flexbox para colocar um botão abaixo do outro.
4. Configurei os campos para sugerir o teclado decimal e ajustei o [JavaScript](../src/js/scripts.js) para aceitar tanto `1,75` quanto `1.75`.
5. Usei CSS Grid para manter as três colunas da tabela alinhadas.
6. Testei o cálculo no navegador e comparei as telas de 500 px e 501 px para conferir a mudança de layout.

### Formulário e resultado em uma tela de 390 × 844 px

| Altura de 1,75 m e peso de 80 kg | IMC de 26,1 e categoria “Sobrepeso” |
| :---: | :---: |
| ![Formulário no celular com ícones nos campos e botões empilhados](imagens/13-celular-formulario.png) | ![Resultado no celular com a categoria em amarelo e a tabela em três colunas](imagens/13-celular-resultado.png) |

[Voltar ao projeto](../README.md)
