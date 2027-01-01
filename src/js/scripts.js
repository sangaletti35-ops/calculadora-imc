console.log("teste");

// 1. Faixas de IMC usadas no cálculo e na tabela
// O campo obesity guarda os códigos da aula, sem significado clínico.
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

// 2. Elementos do formulário, da tabela e do resultado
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

// Cria uma linha na tabela para cada faixa de IMC.
function createTable(data) {
    data.forEach((item) => {

        const div = document.createElement("div");
        div.classList.add("table-data");

        const classification = document.createElement("p");
        classification.innerText = item.classification;

        const info = document.createElement("p");
        info.innerText = item.info;

        const obesity = document.createElement("p");
        obesity.innerText = item.obesity;

        div.appendChild(classification);
        div.appendChild(info);
        div.appendChild(obesity);

        imctable.appendChild(div);
    });
}

// Limpa os campos de altura e peso.
function clearinput() {
    heightInput.value = "";
    weightInput.value = "";
}

// Troca pontos por vírgulas e mantém apenas dígitos e vírgulas.
function valiDigits(text) {
    return text.replace(/\./g, ",").replace(/[^0-9,]/g, "");
}

// Calcula o IMC e devolve o valor como texto com uma casa decimal.
function calculateIMC(weight, height) {
    const imc = (weight / (height * height)).toFixed(1);
    return imc;
}

// Alterna entre o formulário e o resultado sem apagar as medidas.
function showOrHideResults() {
    calcContainer.classList.toggle("hide");
    resultContainer.classList.toggle("hide");
}

// 4. Monta a tabela uma única vez ao carregar a página.
createTable(data);

// 5. Eventos do formulário

// Filtra os valores digitados ou colados nos dois campos.
[heightInput, weightInput].forEach(element => {
    element.addEventListener("input", (e) => {
       const updatevalue = valiDigits(e.target.value);
       e.target.value = updatevalue;
    });
});

// Limpar apaga as duas medidas.
btnClear.addEventListener("click", (e) => {
    e.preventDefault();
    clearinput();
});

// Ver Resultado e Enter calculam o IMC e exibem a classificação.
imcForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // O sinal + converte o texto em número após a troca da vírgula pelo ponto.
    const height = +heightInput.value.replace(",", ".");
    const weight = +weightInput.value.replace(",", ".");

    if (!weight || !height) {
        alert("Informe altura e peso maiores que zero. Use vírgula ou ponto para os decimais.");
        return;
    }
    const imc = calculateIMC(weight, height);
    let info;
    const linhas = imctable.querySelectorAll(".table-data");

    // Cada faixa tem o mesmo índice que sua linha na tabela.
    data.forEach((item, index) => {

    const pertenceAFaixa =
        imc >= item.min && imc <= item.max;

    // Destaca a faixa atual e remove o destaque das demais.
    linhas[index].classList.toggle("destaque", pertenceAFaixa);

    if (pertenceAFaixa) {
        info = item.info;
    }
});
    if(!info) return;
    // Exibe o IMC com vírgula e a categoria encontrada.
    imcNumber.innerText = imc.replace(".", ",");
    imcInfo.innerText = info;
    showOrHideResults();

    // Define a cor da categoria.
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
            imcInfo.style.color = "var(--cor-obesidade, #E05858)";
            break;
        case "Obesidade grave":
            imcInfo.style.color = "var(--cor-obesidade-grave, #B3261E)";
            break;
    }
});

// Voltar mantém as medidas e posiciona o cursor no campo de altura.
backBtn.addEventListener("click", () => {
    showOrHideResults();
    heightInput.focus();
});

// 6. Rolagem automática das perguntas frequentes
const perguntas = document.querySelectorAll(".perguntas details");

perguntas.forEach((pergunta) => {

    let posicaoAnterior = 0;

    pergunta.addEventListener("toggle", () => {

        if (pergunta.open) {

            // Guarda a posição atual da página
            posicaoAnterior = window.scrollY;

            // Mostra a pergunta e sua resposta
            pergunta.scrollIntoView({
                block: "nearest"
            });

        } else {

            // Retorna à posição anterior
            window.scrollTo({
                top: posicaoAnterior
            });

        }
    });
});

