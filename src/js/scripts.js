// Roteiro de estudo
// Ao abrir a página, o script lê os dados, localiza os elementos e monta a tabela.
// Depois, cada ação do usuário dispara um dos eventos da seção 5.
// Para acompanhar o cálculo, experimente digitar 1.75 no campo de altura e 80 no de peso.

// A mensagem "teste" no console confirma que o navegador iniciou este script.
console.log("teste");

// 1. Dados da tabela
// data é uma lista (array). Cada objeto entre chaves representa uma linha.
// min e max delimitam a faixa usada no cálculo. classification é o texto da
// primeira coluna e info é a categoria que também aparece acima da tabela.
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

// O espaço no seletor indica que procuramos um span dentro do elemento com esse ID.
// Assim podemos atualizar o número e a categoria sem apagar os rótulos do HTML.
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

// O teclado sugerido por inputmode="decimal" pode oferecer ponto ou vírgula.
// valiDigits padroniza o texto enquanto o usuário digita. A conversão em número
// só acontece no envio do formulário, na etapa 5.3.
function valiDigits(text) {
    // 1. Na expressão regular, \. representa um ponto literal. O primeiro
    //    replace troca cada ponto por vírgula. "1.75 m" vira "1,75 m".
    // 2. [^0-9,] encontra qualquer caractere que não seja dígito nem vírgula.
    //    Substituí-lo por "" remove as letras e os espaços, deixando "1,75".
    // Nos dois padrões, g faz a busca continuar após a primeira ocorrência.
    return text.replace(/\./g, ",").replace(/[^0-9,]/g, "");
}

function calculateIMC(weight, height) {
    // Dividimos o peso em quilos pela altura em metros multiplicada por ela mesma.
    // Com 80 kg e 1,75 m, a divisão dá aproximadamente 26,1224.
    // toFixed(1) arredonda para uma casa decimal e devolve o texto "26.1".
    const imc = (weight / (height * height)).toFixed(1);
    return imc;
}

// Em styles.css, hide oculta um elemento com display: none.
// toggle adiciona a classe se ela estiver ausente e a remove se estiver presente.
// Apenas o resultado começa oculto. Ao alternar os dois, um aparece e o outro some.
function showOrHideResults() {
    calcContainer.classList.toggle("hide");
    resultContainer.classList.toggle("hide");
}

// 4. Inicialização
// A tabela é montada uma única vez. Se chamássemos createTable a cada envio,
// appendChild acrescentaria mais cinco linhas a cada novo cálculo.
createTable(data);

// 5. Eventos do formulário
// 5.1. Digitar ou colar os valores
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

// 5.2. Limpar os valores para começar de novo
btnClear.addEventListener("click", (e) => {
    // Impede a ação automática do botão para que clearinput faça a limpeza.
    e.preventDefault();
    clearinput();
});

// 5.3. Enviar o formulário e converter os valores
// O evento submit atende tanto ao clique em Ver Resultado quanto à tecla Enter.
imcForm.addEventListener("submit", (e) => {
    // Evita que a página recarregue antes de mostrar o resultado.
    e.preventDefault();

    // value contém texto. Para calcular, trocamos a vírgula pelo ponto que
    // JavaScript reconhece como separador decimal. O sinal + antes da expressão
    // converte o texto em número. Assim, "1,75" vira "1.75" e depois o número 1.75.
    const height = +heightInput.value.replace(",", ".");
    const weight = +weightInput.value.replace(",", ".");

    // 5.4. Conferir os valores antes da divisão
    // Um campo vazio vira 0 e um texto como "1,7,5" vira NaN (valor numérico inválido).
    // O operador ! identifica os dois casos. Com ||, basta um campo falhar
    // para exibir o aviso. O return encerra este envio e mantém o formulário aberto.
    if (!weight || !height) {
        alert("Informe altura e peso maiores que zero. Use vírgula ou ponto para os decimais.");
        return;
    }
    // 5.5. Calcular e procurar a categoria na mesma lista que gerou a tabela
    const imc = calculateIMC(weight, height);
    let info;

    // Como min e max são números, o JavaScript converte "26.1" em número
    // durante a comparação. O operador && exige que as duas condições sejam
    // verdadeiras. Como 26,1 está entre 25 e 29,9, info recebe "Sobrepeso".
    data.forEach((item) => {
        if(imc >= item.min && imc <= item.max) {
            info = item.info;


        }
    });
    // 5.6. Mostrar o resultado apenas se uma faixa tiver sido encontrada
    if(!info) return;
    // O valor retornado por toFixed continua sendo texto. Para exibir o resultado
    // em português, voltamos a usar a vírgula e mostramos "26,1".
    imcNumber.innerText = imc.replace(".", ",");
    imcInfo.innerText = info;
    showOrHideResults();

    // 5.7. Escolher a cor do nome da categoria
    // O switch compara info com cada case. O break encerra o switch assim que
    // a cor é aplicada. Por exemplo, "Sobrepeso" recebe o tom amarelo.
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
            // var() é uma função do CSS. O navegador procura a cor definida
            // em mobile.css e, se a variável estiver ausente, usa #E05858.
            imcInfo.style.color = "var(--cor-obesidade, #E05858)";
            break;
        case "Obesidade grave":
            imcInfo.style.color = "var(--cor-obesidade-grave, #B3261E)";
            break;
    }
});

// 5.8. Voltar para corrigir uma medida
// Alternar a visibilidade preserva os valores. focus() posiciona o cursor
// no campo de altura para que o usuário possa editar e calcular novamente.
backBtn.addEventListener("click", () => {
    showOrHideResults();
    heightInput.focus();
});

