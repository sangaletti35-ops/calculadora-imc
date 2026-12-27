# Evolução do projeto

## 01 · Estrutura inicial

Criei a página HTML e conectei os arquivos de estilo e de script. Antes de montar o formulário, usei dois testes simples para conferir os caminhos dos arquivos.

| Arquivo | Resultado esperado |
| --- | --- |
| [styles.css](../src/css/styles.css) | O título “teste” aparece em vermelho. |
| [scripts.js](../src/js/scripts.js) | A mensagem `teste` aparece no console do navegador. |

O atributo `defer` permite baixar o script enquanto o navegador lê o HTML e executá-lo depois que a página foi analisada.

## 02 · Campos de altura e peso

Adicionei ao [formulário](../src/index.html) os campos de altura em metros e peso em quilogramas. Cada rótulo usa `for` com o mesmo valor do `id` do campo. Assim, clicar no rótulo leva o cursor ao campo correspondente.

O peso aparecia na tela, mas estava fora do formulário. Agrupei os dois campos em `form-inputs`, cada um em sua própria `div` com a classe `form-control`.

No [CSS](../src/css/styles.css), defini a fonte Lato, zerei as margens e os espaçamentos internos e usei `border-box` para incluir bordas e preenchimento nas dimensões dos elementos.

## 03 · Botões e área de resultado

Adicionei os botões **Calcular IMC**, **Limpar** e **Voltar**. O botão Limpar usa `type="reset"` para restaurar os campos sem enviar o formulário.

Reservei dois elementos `<span>` para exibir o IMC e a categoria. Também preparei o cabeçalho da tabela de classificações.

Durante o teste, o navegador exibiu parte do HTML como texto. A causa foi o espaço entre `<` e `p`. A abertura correta é `<p id="imc-result">`.

[Voltar ao projeto](../README.md)
