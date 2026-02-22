//funcão para adicionar o valor do botão clicado no input

function clickButton(caracter)  {
    //variavel do input                                          //value pega o valor do input
    const valorInput = document.querySelector('.entradaCaracter').value;

    //pega o valor atual do input e adiciona mais o valor do botão clicado!!!!! Adicionar não é somar!!!
    document.querySelector('.entradaCaracter').value = valorInput + caracter; 
}


//função para limpar o valor do input
function limparInput() {
    document.querySelector('.entradaCaracter').value = '';
}


//função para calcular o valor do input
function calcular() {
    //variavel do input                                          //value pega o valor do input
    const valorInput = document.querySelector('.entradaCaracter').value;

    // variavel resutado  // eval avalia a string do input e faz o calculo da conta.
    const resultado = eval(valorInput);

    //o valor do input agora é o resultado do calculo e exibe o resultado no input.
    document.querySelector('.entradaCaracter').value = resultado;
}

//função para inverter o sinal do valor do input
function inverter() {
    //variavel do input                                          //value pega o valor do input
    const valorInput = document.querySelector('.entradaCaracter').value;

    //toda vez que o botão é clicado, o valor do input é multiplicado por -1, ou seja, se for positivo vira negativo e se for negativo vira positivo.
    document.querySelector('.entradaCaracter').value = valorInput * -1;
}