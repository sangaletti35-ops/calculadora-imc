# Calculadora de IMC

> Uma calculadora de Índice de Massa Corporal responsiva e com interface limpa, desenvolvida com HTML, CSS e JavaScript puro.

![Status](https://img.shields.io/badge/status-concluído-success)
![License](https://img.shields.io/badge/licença-MIT-blue)
![HTML](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
[![testes](https://github.com/sangaletti35-ops/calculadora-imc/actions/workflows/testes.yml/badge.svg)](https://github.com/sangaletti35-ops/calculadora-imc/actions/workflows/testes.yml)

## Sobre o Projeto

A Calculadora de IMC permite que o usuário informe seu peso e altura para calcular automaticamente o Índice de Massa Corporal e receber a classificação correspondente — de "muito abaixo do peso" a "obesidade III".

O projeto foi desenvolvido com foco em simplicidade, boa experiência do usuário e código limpo: as regras do cálculo ficam separadas da página e são cobertas por testes automatizados.

<p align="center">
  <img src="docs/resultado.png" width="300" alt="Resultado para 1,75 m e 70 kg: IMC 22,86, peso normal, com a faixa destacada na tabela">
  &nbsp;&nbsp;
  <img src="docs/validacao.png" width="300" alt="Mensagem de erro em vermelho pedindo o peso, que ficou em branco">
</p>

## Funcionalidades

- Cálculo do IMC com duas casas decimais (peso ÷ altura²)
- Classificação automática: todo valor cai em exatamente uma faixa
- Feedback visual: cartão verde, laranja ou vermelho conforme a classificação e a faixa destacada na tabela
- Faixa de peso considerada normal para a altura informada
- Validação dos campos com mensagens claras; aceita vírgula ou ponto (`1,75` ou `1.75`)
- Funciona no celular, calcula com o Enter e o resultado é anunciado por leitores de tela

## Classificação

| IMC | Situação |
|---|---|
| abaixo de 17,00 | Muito abaixo do peso |
| 17,00 a 18,49 | Abaixo do peso |
| 18,50 a 24,99 | Peso normal |
| 25,00 a 29,99 | Acima do peso |
| 30,00 a 34,99 | Obesidade I |
| 35,00 a 39,99 | Obesidade II (severa) |
| 40,00 ou mais | Obesidade III (mórbida) |

O IMC é arredondado para duas casas **antes** de ser classificado, para que o número mostrado e a classificação sempre combinem (24,996 aparece como 25,00 e é classificado como "Acima do peso").

> O IMC é uma referência para adultos e não substitui a avaliação de um profissional de saúde.

## Tecnologias Utilizadas

- HTML5
- CSS3
- JavaScript (sem bibliotecas)
- Node.js — só para rodar os testes, com o test runner que já vem nele
- GitHub Actions — os testes rodam a cada push

## Como Usar

1. Clone o repositório:
   ```bash
   git clone https://github.com/sangaletti35-ops/calculadora-imc.git
   ```
2. Abra o arquivo `index.html` no navegador (dois cliques bastam, não precisa instalar nada).
3. Informe a altura em metros e o peso em quilos e clique em **Calcular** (ou aperte Enter).

## Estrutura

```text
calculadora-imc/
├── index.html          ← a página
├── estilo.css          ← o visual (responsivo)
├── imc.js              ← as regras: validação, cálculo e classificação
├── app.js              ← liga a página às regras
├── test/imc.test.js    ← testes automatizados das regras
└── package.json        ← só define o comando npm test
```

O `imc.js` não conhece a página: recebe textos e números e devolve resultados. Por isso ele pode ser testado no Node, sem navegador.

## Testes

Com o [Node.js](https://nodejs.org/) 22 ou mais novo, na pasta do projeto:

```bash
npm test
```

São 34 testes, sem nenhuma dependência para instalar. Eles conferem a leitura de números com vírgula ou ponto, a validação de cada campo, os limites de cada faixa (16,99 / 17 / 18,49 / 18,5 ...), a faixa de peso normal para alturas de 1,40 m a 2,10 m e se a página carrega o que o `app.js` precisa.

### Bugs corrigidos

| Antes | Agora |
|---|---|
| Altura em branco com peso 70: **"Obesidade III (mórbida)"** (70 ÷ 0 dá `Infinity`) | Mensagem "Informe a sua altura." |
| Peso em branco: **"Muito abaixo do peso"** (0 ÷ altura² dá 0) | Mensagem "Informe o seu peso." |
| Altura em centímetros (175): "Muito abaixo do peso" | Mensagem pedindo a altura em metros |
| IMC exatamente 40, ou entre 18,49 e 18,50, 24,99 e 25,00 etc.: alerta **vazio** | Faixas sem buracos entre elas |
| Resultado só em um `alert`, sem o valor do IMC | Valor, classificação, cor e faixa destacada na própria página |
| Sem `charset` nem `viewport` e com largura fixa de 400px | Acentos garantidos em UTF-8 e layout que se ajusta ao celular |
