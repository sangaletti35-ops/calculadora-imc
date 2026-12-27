console.log("teste");

// Dados do IMC da aula. Cada objeto representa uma linha da tabela.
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

// seleção de elementos ações principais de nosso sistema
const imctable = document.querySelector(".imc-table");

const heightInput = document.querySelector("#height");

const weightInput = document.querySelector("#weight");

const btnCalculate = document.querySelector("#calc-btn");

const btnClear = document.querySelector("#clear-btn");

//funções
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

//inicialização do projeto

createTable(data);


//eventos

