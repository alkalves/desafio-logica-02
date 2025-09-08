function somarDoisNumeros (valor1, valor2) {
    //Faz a soma de dois valores
    const resultado = valor1 + valor2;
    return resultado;
}

function calcularMediaDeDoisNumeros (valor1, valor2) {
    //Soma dois valores
    const resultadoSomaDeDoisNumeros = somarDoisNumeros(valor1,valor2);

    //Divide pela quantidade de valores somados
    const resultadoMediaDeDoisNumeros = resultadoSomaDeDoisValores /2;

    //Retorna o resultado
    return resultadoMediaDeDoisNumeros;
}

function subtrairDoisNumeros (valor1, valor2) {
    // Faz a subtração de dois valores
    const resultado = valor1 - valor2;
    return resultado;
}

function multiplicarDoisNumeros (valor1, valor2) {
    // Faz a multiplicação de dois valores
    const resultado = valor1 * valor2;
    return resultado;
}

function dividirDoisNumeros (valor1, valor2) {
    // Faz a divisão de dois valores
    const resultado = valor1 / valor2;
    return resultado;
}

module.exports = {
    somarDoisNumeros,
    subtrairDoisNumeros,
    multiplicarDoisNumeros,
    dividirDoisNumeros
}