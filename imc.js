// Regras da calculadora de IMC, sem nenhuma dependência da página:
// assim elas podem ser testadas no Node (veja test/imc.test.js).
const CalculadoraIMC = (() => {
  "use strict";

  // Limites folgados: servem para pegar unidade trocada (altura em
  // centímetros, peso em gramas) e erro de digitação.
  const ALTURA_MINIMA = 0.5;
  const ALTURA_MAXIMA = 3;
  const PESO_MINIMO = 1;
  const PESO_MAXIMO = 700;

  // Cada faixa vai do fim da anterior (incluído) até o seu "ate" (excluído).
  // Na versão antiga as faixas eram fechadas (17 a 18,49; 18,5 a 24,99...),
  // então valores como 18,495, 24,996 e o próprio 40 não caíam em nenhuma.
  const FAIXAS = Object.freeze([
    Object.freeze({ ate: 17, situacao: "Muito abaixo do peso", nivel: "risco" }),
    Object.freeze({ ate: 18.5, situacao: "Abaixo do peso", nivel: "atencao" }),
    Object.freeze({ ate: 25, situacao: "Peso normal", nivel: "normal" }),
    Object.freeze({ ate: 30, situacao: "Acima do peso", nivel: "atencao" }),
    Object.freeze({ ate: 35, situacao: "Obesidade I", nivel: "risco" }),
    Object.freeze({ ate: 40, situacao: "Obesidade II (severa)", nivel: "risco" }),
    Object.freeze({ ate: Infinity, situacao: "Obesidade III (mórbida)", nivel: "risco" }),
  ]);

  // Aceita "1,75" e "1.75", com ou sem espaços nas pontas.
  // Devolve NaN para vazio, letras, negativos ou mais de uma vírgula.
  function lerNumero(texto) {
    const limpo = String(texto ?? "").trim().replace(",", ".");
    return /^\d+(\.\d+)?$/.test(limpo) ? Number(limpo) : NaN;
  }

  // Confere os dois campos na ordem da tela. Em caso de erro, diz qual
  // campo corrigir e o que escrever na mensagem.
  function validar(alturaTexto, pesoTexto) {
    const altura = lerNumero(alturaTexto);
    const peso = lerNumero(pesoTexto);

    if (String(alturaTexto ?? "").trim() === "") {
      return erro("altura", "Informe a sua altura.");
    }
    if (Number.isNaN(altura) || altura < ALTURA_MINIMA || altura > ALTURA_MAXIMA) {
      return erro("altura", "Informe a altura em metros, entre 0,5 e 3 (por exemplo 1,75).");
    }
    if (String(pesoTexto ?? "").trim() === "") {
      return erro("peso", "Informe o seu peso.");
    }
    if (Number.isNaN(peso) || peso < PESO_MINIMO || peso > PESO_MAXIMO) {
      return erro("peso", "Informe o peso em quilos, entre 1 e 700 (por exemplo 70,5).");
    }
    return { ok: true, altura, peso };
  }

  function erro(campo, mensagem) {
    return { ok: false, campo, mensagem };
  }

  // Arredonda para 2 casas antes de classificar, para que o número
  // mostrado na tela e a classificação sempre combinem
  // (24,996 aparece como 25,00 e é classificado como 25,00).
  function arredondar(valor, casas) {
    const fator = 10 ** casas;
    return Math.round(valor * fator) / fator;
  }

  function classificar(imc) {
    if (!Number.isFinite(imc) || imc <= 0) {
      throw new RangeError(`IMC inválido: ${imc}`);
    }
    return FAIXAS.find((faixa) => imc < faixa.ate);
  }

  // Faixa de peso em que o IMC fica em "Peso normal" para esta altura,
  // com 1 casa decimal e arredondada para dentro da faixa.
  function pesoNormal(altura) {
    const quadrado = altura * altura;
    return {
      minimo: Math.ceil(18.5 * quadrado * 10) / 10,
      maximo: Math.floor(24.99 * quadrado * 10) / 10,
    };
  }

  // A conta em si: peso dividido pela altura ao quadrado.
  function calcular(altura, peso) {
    const imc = arredondar(peso / (altura * altura), 2);
    const faixa = classificar(imc);
    return {
      imc,
      situacao: faixa.situacao,
      nivel: faixa.nivel,
      faixa: FAIXAS.indexOf(faixa),
      pesoNormal: pesoNormal(altura),
    };
  }

  // 22.857 -> "22,86" (padrão brasileiro: vírgula decimal)
  function formatar(numero, casas) {
    return numero.toLocaleString("pt-BR", {
      minimumFractionDigits: casas,
      maximumFractionDigits: casas,
    });
  }

  // Texto da coluna "IMC" da tabela: "18,50 a 24,99", "40,00 ou mais"...
  function descreverFaixa(indice) {
    const faixa = FAIXAS[indice];
    if (indice === 0) {
      return `abaixo de ${formatar(faixa.ate, 2)}`;
    }
    const inicio = formatar(FAIXAS[indice - 1].ate, 2);
    if (faixa.ate === Infinity) {
      return `${inicio} ou mais`;
    }
    return `${inicio} a ${formatar(arredondar(faixa.ate - 0.01, 2), 2)}`;
  }

  return Object.freeze({
    FAIXAS,
    lerNumero,
    validar,
    classificar,
    calcular,
    pesoNormal,
    formatar,
    descreverFaixa,
  });
})();

// No navegador, CalculadoraIMC fica disponível para o app.js;
// no Node, é exportada para os testes.
if (typeof module !== "undefined") {
  module.exports = CalculadoraIMC;
}
