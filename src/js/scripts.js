// Esta mensagem aparece no console do navegador quando o script começa a rodar.
console.log("teste");

// 1. Dados da tabela
// data é uma lista (array). Cada objeto entre chaves representa uma linha.
// Os limites min e max consideram o IMC com uma casa decimal.
// obesity é o código usado no exemplo da aula, não um grau clínico de obesidade.
const data = [
    {
        min: 0,
        max: 18.4,
        classification: "Menor que 18,5",
        info: "Magreza",
        obesity: "0",
    },
    {
        min: 18.5,
        max: 24.9,
        classification: "Entre 18,5 e 24,9",
        info: "Normal",
        obesity: "0",
    },
    {
        min: 25,
        max: 29.9,
        classification: "Entre 25,0 e 29,9",
        info: "Sobrepeso",
        obesity: "1",
    },
    {
        min: 30,
        max: 39.9,
        classification: "Entre 30,0 e 39,9",
        info: "Obesidade",
        obesity: "2",
    },
    {
        min: 40,
        max: Infinity, // Esta faixa não tem limite superior.
        classification: "40,0 ou mais",
        info: "Obesidade grave",
        obesity: "3",
    },
];

// 2. Elementos do HTML
// querySelector busca o primeiro elemento que corresponde ao seletor.
// O ponto indica uma classe e a cerquilha (#) indica um ID.
const imctable = document.querySelector(".imc-table");

const heightInput = document.querySelector("#height");

const weightInput = document.querySelector("#weight");

const imcForm = document.querySelector("#imc-form");

const btnClear = document.querySelector("#clear-btn");

const imcNumber = document.querySelector("#imc-result span");

const imcInfo = document.querySelector("#imc-category span");

const backBtn = document.querySelector("#back-btn");

const calcContainer = document.querySelector("#calc-container");

const resultContainer = document.querySelector("#result-container");


// 3. Funções da calculadora

// createTable recebe a lista de dados e monta as linhas da tabela.
function createTable(data) {
    // forEach repete o trecho abaixo para cada objeto da lista.
    // A cada repetição, item representa a faixa de IMC atual.
    data.forEach((item) => {

        // Cria uma div para a linha e aplica a classe usada no CSS.
        const div = document.createElement("div");
        div.classList.add("table-data");

        // Cada parágrafo representa uma coluna. innerText define o texto visível.
        const classification = document.createElement("p");
        classification.innerText = item.classification;

        const info = document.createElement("p");
        info.innerText = item.info;

        const obesity = document.createElement("p");
        obesity.innerText = item.obesity;

        // appendChild coloca os três parágrafos dentro da div, na ordem das colunas.
        div.appendChild(classification);
        div.appendChild(info);
        div.appendChild(obesity);

        // Adiciona a linha pronta à tabela da página.
        imctable.appendChild(div);
    });
}

// clearinput esvazia os dois campos ao atribuir um texto vazio ("") a cada value.
function clearinput() {
    heightInput.value = "";
    weightInput.value = "";
}

// valiDigits recebe o texto do campo no parâmetro text e devolve o texto filtrado.
function valiDigits(text) {
    // [^0-9,] encontra tudo que não é dígito nem vírgula.
    // O g faz o replace remover todas as ocorrências. Exemplo: "70,5 kg" vira "70,5".
    return text.replace(/[^0-9,]/g, "");
}

function calculateIMC(weight, height) {
    // O IMC é calculado dividindo o peso pelo quadrado da altura.
    const imc = (weight / (height * height)).toFixed(1);
    return imc;
}

// A classe hide passa de uma tela para a outra.
function showOrHideResults() {
    calcContainer.classList.toggle("hide");
    resultContainer.classList.toggle("hide");
}

// 4. Inicialização
// Aqui chamamos a função para montar a tabela assim que o script roda.
createTable(data);

// 5. Eventos do formulário
// forEach registra a mesma ação nos dois campos, um de cada vez.
[heightInput, weightInput].forEach(element => {
    // O evento input acontece quando o usuário digita, apaga ou cola texto.
    element.addEventListener("input", (e) => {
       // e.target é o campo alterado. value é o texto que está nele.
       const updatevalue = valiDigits(e.target.value);
       // Coloca o texto filtrado de volta no mesmo campo.
       e.target.value = updatevalue;
    });
});

// Ao clicar em Limpar, o navegador executa a função abaixo.
btnClear.addEventListener("click", (e) => {
    // Impede a ação automática do botão para que clearinput faça a limpeza.
    e.preventDefault();
    clearinput();
});

// O formulário é enviado ao clicar em Ver Resultado ou pressionar Enter.
imcForm.addEventListener("submit", (e) => {
    // Evita que a página recarregue antes de mostrar o resultado.
    e.preventDefault();
    const height = +heightInput.value.replace(",", ".");
    const weight = +weightInput.value.replace(",", ".");

    if (!weight || !height) {
        alert("Informe altura e peso maiores que zero. Use vírgula para os decimais.");
        return;
    }
    const imc = calculateIMC(weight, height);
    let info;

    data.forEach((item) => {
        if(imc >= item.min && imc <= item.max) {
            info = item.info;


        }
    });
    if(!info) return;
    imcNumber.innerText = imc.replace(".", ",");
    imcInfo.innerText = info;
    showOrHideResults();
    switch(info) {
        case "Magreza":
            imcInfo.style.color = "#96A3AB";
            break;
        case "Normal":
            imcInfo.style.color = "#0CCE6B";

            break;
        case "Sobrepeso":
            imcInfo.style.color = "#E2B036";
            break;
        case "Obesidade":
            imcInfo.style.color = "#E05858";
            break;
        case "Obesidade grave":
            imcInfo.style.color = "#B3261E";
            break;
    }
});

// Volta à calculadora mantendo os valores para facilitar ajustes.
backBtn.addEventListener("click", () => {
    showOrHideResults();
    heightInput.focus();
});

