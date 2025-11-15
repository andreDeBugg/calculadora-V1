// Adiciona evento ao botão de soma (submit)
document.getElementById("btnSoma").addEventListener("click", function (event) {

    event.preventDefault();
    // Impede o comportamento padrão do form (recarregar a página)

    // Captura e converte os valores dos inputs
    let valor1 = Number(parseFloat(document.getElementById("valor1").value));
    let valor2 = Number(parseFloat(document.getElementById("valor2").value));

    // Captura o tipo de operação escolhida no select
    let operacao = document.getElementById("selectOperacao").value;

    // Elemento onde exibirá o resultado
    let resultadoSoma = document.getElementById("resultadoSoma");

    let resultado = 0; // variável que receberá o resultado final

    // Verifica se os valores são válidos
    if (isNaN(valor1) || isNaN(valor2)) {
        alert("Por favor, insira ambos os valores.");
        resultadoSoma.innerText = "DIGITO INVÁLIDO";
        resultadoSoma.style.color = "red";
        resultadoSoma.style.textDecoration = "none";
        return; // para a execução aqui
    }
    else {
        resultadoSoma.style.color = "black";
    }

    // Escolhe a operação matemática correspondente
    switch (operacao) {
        case "+":
            resultado = valor1 + valor2;
            break;

        case "*":
            resultado = valor1 * valor2;
            break;

        case "-":
            resultado = valor1 - valor2;
            break;

        case "/":
            // Verifica divisão por zero
            if (valor2 === 0) {
                alert("Erro: Divisão por zero não é permitida.");
                return;
            }
            resultado = valor1 / valor2;
            break;
    }

    // Mostra o resultado na tela
    resultadoSoma.innerText = "Resultado: " + resultado;
});