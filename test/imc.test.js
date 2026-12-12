const { describe, test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const CalculadoraIMC = require("../imc.js");

describe("lerNumero", () => {
  test("aceita vírgula ou ponto como separador decimal", () => {
    assert.equal(CalculadoraIMC.lerNumero("1,75"), 1.75);
    assert.equal(CalculadoraIMC.lerNumero("1.75"), 1.75);
    assert.equal(CalculadoraIMC.lerNumero(" 70 "), 70);
  });

  test("devolve NaN para o que não é número", () => {
    for (const texto of ["", "   ", "abc", "1,7,5", "-70", "1e3", "70kg", null, undefined]) {
      assert.ok(Number.isNaN(CalculadoraIMC.lerNumero(texto)), `"${texto}" deveria dar NaN`);
    }
  });
});

describe("validar", () => {
  test("aceita altura e peso válidos e devolve os números", () => {
    assert.deepEqual(CalculadoraIMC.validar("1,75", "70,5"), { ok: true, altura: 1.75, peso: 70.5 });
  });

  test("altura vazia pede a altura (antes o resultado era 'Obesidade III')", () => {
    assert.deepEqual(CalculadoraIMC.validar("", "70"),
      { ok: false, campo: "altura", mensagem: "Informe a sua altura." });
  });

  test("peso vazio pede o peso (antes o resultado era 'Muito abaixo do peso')", () => {
    assert.deepEqual(CalculadoraIMC.validar("1,75", "  "),
      { ok: false, campo: "peso", mensagem: "Informe o seu peso." });
  });

  test("altura em centímetros, negativa ou com letras é recusada", () => {
    for (const altura of ["175", "-1,75", "0", "0,3", "3,1", "um metro"]) {
      const resposta = CalculadoraIMC.validar(altura, "70");
      assert.equal(resposta.ok, false, altura);
      assert.equal(resposta.campo, "altura", altura);
      assert.equal(resposta.mensagem, "Informe a altura em metros, entre 0,5 e 3 (por exemplo 1,75).");
    }
  });

  test("peso fora de 1 a 700 kg ou com letras é recusado", () => {
    for (const peso of ["0", "0,5", "70000", "-70", "setenta"]) {
      const resposta = CalculadoraIMC.validar("1,75", peso);
      assert.equal(resposta.ok, false, peso);
      assert.equal(resposta.campo, "peso", peso);
      assert.equal(resposta.mensagem, "Informe o peso em quilos, entre 1 e 700 (por exemplo 70,5).");
    }
  });

  test("aceita os limites exatos", () => {
    assert.equal(CalculadoraIMC.validar("0,5", "1").ok, true);
    assert.equal(CalculadoraIMC.validar("3", "700").ok, true);
  });

  test("com os dois campos errados, aponta primeiro a altura", () => {
    assert.equal(CalculadoraIMC.validar("", "").campo, "altura");
  });
});

describe("classificar", () => {
  const casos = [
    [16.99, "Muito abaixo do peso"],
    [17, "Abaixo do peso"],
    [18.49, "Abaixo do peso"],
    [18.5, "Peso normal"],
    [24.99, "Peso normal"],
    [25, "Acima do peso"],
    [29.99, "Acima do peso"],
    [30, "Obesidade I"],
    [34.99, "Obesidade I"],
    [35, "Obesidade II (severa)"],
    [39.99, "Obesidade II (severa)"],
    [40, "Obesidade III (mórbida)"],
    [55, "Obesidade III (mórbida)"],
  ];
  for (const [imc, situacao] of casos) {
    test(`${imc} → ${situacao}`, () => {
      assert.equal(CalculadoraIMC.classificar(imc).situacao, situacao);
    });
  }

  test("valores que antes caíam entre duas faixas agora são classificados", () => {
    for (const imc of [18.495, 24.995, 29.995, 34.995, 39.995]) {
      assert.ok(CalculadoraIMC.classificar(imc), `${imc} ficou sem classificação`);
    }
  });

  test("recusa IMC zero, negativo ou que não é número", () => {
    for (const imc of [0, -1, NaN, Infinity]) {
      assert.throws(() => CalculadoraIMC.classificar(imc), RangeError);
    }
  });

  test("cada faixa tem um nível de cor conhecido", () => {
    for (const faixa of CalculadoraIMC.FAIXAS) {
      assert.ok(["normal", "atencao", "risco"].includes(faixa.nivel), faixa.situacao);
    }
  });
});

describe("calcular", () => {
  test("1,75 m e 70 kg → IMC 22,86, Peso normal", () => {
    assert.deepEqual(CalculadoraIMC.calcular(1.75, 70), {
      imc: 22.86,
      situacao: "Peso normal",
      nivel: "normal",
      faixa: 2,
      pesoNormal: { minimo: 56.7, maximo: 76.5 },
    });
  });

  test("IMC exatamente 40 → Obesidade III (antes a mensagem saía vazia)", () => {
    const calculo = CalculadoraIMC.calcular(1.5, 90);
    assert.equal(calculo.imc, 40);
    assert.equal(calculo.situacao, "Obesidade III (mórbida)");
  });

  test("o número mostrado e a classificação sempre combinam", () => {
    // 76,55 / 1,75² = 24,9959...: aparece como 25,00, então é "Acima do peso"
    const calculo = CalculadoraIMC.calcular(1.75, 76.55);
    assert.equal(CalculadoraIMC.formatar(calculo.imc, 2), "25,00");
    assert.equal(calculo.situacao, "Acima do peso");
  });

  test("os limites do peso normal ficam dentro da faixa, em qualquer altura", () => {
    for (let cm = 140; cm <= 210; cm++) {
      const altura = cm / 100;
      const { minimo, maximo } = CalculadoraIMC.pesoNormal(altura);
      assert.equal(CalculadoraIMC.calcular(altura, minimo).situacao, "Peso normal", `mínimo para ${altura} m`);
      assert.equal(CalculadoraIMC.calcular(altura, maximo).situacao, "Peso normal", `máximo para ${altura} m`);
      assert.ok(minimo - 18.5 * altura * altura < 0.1 + 1e-9, `mínimo folgado demais para ${altura} m`);
      assert.ok(24.99 * altura * altura - maximo < 0.1 + 1e-9, `máximo folgado demais para ${altura} m`);
    }
  });
});

describe("textos da tela", () => {
  test("formata no padrão brasileiro", () => {
    assert.equal(CalculadoraIMC.formatar(22.857, 2), "22,86");
    assert.equal(CalculadoraIMC.formatar(40, 2), "40,00");
    assert.equal(CalculadoraIMC.formatar(56.7, 1), "56,7");
  });

  test("a tabela descreve as faixas sem buracos entre elas", () => {
    const descricoes = CalculadoraIMC.FAIXAS.map((_, i) => CalculadoraIMC.descreverFaixa(i));
    assert.deepEqual(descricoes, [
      "abaixo de 17,00",
      "17,00 a 18,49",
      "18,50 a 24,99",
      "25,00 a 29,99",
      "30,00 a 34,99",
      "35,00 a 39,99",
      "40,00 ou mais",
    ]);
  });
});

describe("index.html", () => {
  const html = fs.readFileSync(path.join(__dirname, "..", "index.html"), "utf8");

  test("declara idioma, acentuação e largura de celular (antes faltavam)", () => {
    assert.match(html, /<html lang="pt-BR">/);
    assert.match(html, /<meta charset="UTF-8">/);
    assert.match(html, /<meta name="viewport" content="width=device-width, initial-scale=1">/);
  });

  test("carrega as regras antes da tela", () => {
    const regras = html.indexOf('<script src="imc.js">');
    const tela = html.indexOf('<script src="app.js">');
    assert.ok(regras !== -1 && tela !== -1 && regras < tela);
  });

  test("os campos que o app.js procura existem", () => {
    for (const id of ["formulario", "altura", "peso", "erro-altura", "erro-peso", "resultado", "faixas"]) {
      assert.match(html, new RegExp(`id="${id}"`), id);
    }
  });
});
