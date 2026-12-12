// Liga a página às regras do imc.js: lê os campos, mostra os erros e o resultado.
(() => {
  "use strict";

  const formulario = document.getElementById("formulario");
  const campos = {
    altura: document.getElementById("altura"),
    peso: document.getElementById("peso"),
  };
  const resultado = document.getElementById("resultado");
  const corpoDaTabela = document.getElementById("faixas");

  // monta a tabela com as mesmas faixas usadas no cálculo,
  // para a tabela e a regra nunca discordarem
  const linhas = CalculadoraIMC.FAIXAS.map((faixa, indice) => {
    const linha = corpoDaTabela.insertRow();
    linha.insertCell().textContent = CalculadoraIMC.descreverFaixa(indice);
    linha.insertCell().textContent = faixa.situacao;
    return linha;
  });

  // o formulário é enviado pelo botão e também pelo Enter em qualquer campo
  formulario.addEventListener("submit", (evento) => {
    // impede o navegador de recarregar a página
    evento.preventDefault();
    limparErros();

    // algoritmo: obter altura e peso, conferir, calcular e exibir a situação
    const leitura = CalculadoraIMC.validar(campos.altura.value, campos.peso.value);
    if (!leitura.ok) {
      limparResultado();
      mostrarErro(leitura.campo, leitura.mensagem);
      return;
    }
    mostrarResultado(CalculadoraIMC.calcular(leitura.altura, leitura.peso));
  });

  // ao corrigir um campo, a mensagem de erro dele some
  for (const [nome, campo] of Object.entries(campos)) {
    campo.addEventListener("input", () => limparErro(nome));
  }

  function mostrarErro(nome, mensagem) {
    campos[nome].setAttribute("aria-invalid", "true");
    document.getElementById(`erro-${nome}`).textContent = mensagem;
    campos[nome].focus();
  }

  function limparErro(nome) {
    campos[nome].removeAttribute("aria-invalid");
    document.getElementById(`erro-${nome}`).textContent = "";
  }

  function limparErros() {
    Object.keys(campos).forEach(limparErro);
  }

  function limparResultado() {
    resultado.replaceChildren();
    destacarFaixa(-1);
  }

  function mostrarResultado(calculo) {
    const { formatar } = CalculadoraIMC;

    const valor = paragrafo("resultado__valor", "Seu IMC é ");
    const numero = document.createElement("strong");
    numero.textContent = formatar(calculo.imc, 2);
    valor.append(numero);

    const cartao = document.createElement("section");
    cartao.className = "resultado";
    // a cor do cartão vem do nível: normal, atencao ou risco (veja estilo.css)
    cartao.dataset.nivel = calculo.nivel;
    cartao.append(
      valor,
      paragrafo("resultado__situacao", calculo.situacao),
      paragrafo("resultado__dica",
        `Para a sua altura, o peso considerado normal vai de ${formatar(calculo.pesoNormal.minimo, 1)} kg`
        + ` a ${formatar(calculo.pesoNormal.maximo, 1)} kg.`),
    );

    resultado.replaceChildren(cartao);
    destacarFaixa(calculo.faixa);
  }

  // textContent (e não innerHTML) para nunca interpretar o texto como HTML
  function paragrafo(classe, texto) {
    const p = document.createElement("p");
    p.className = classe;
    p.textContent = texto;
    return p;
  }

  function destacarFaixa(indice) {
    linhas.forEach((linha, i) => {
      if (i === indice) {
        linha.setAttribute("aria-current", "true");
      } else {
        linha.removeAttribute("aria-current");
      }
    });
  }
})();
