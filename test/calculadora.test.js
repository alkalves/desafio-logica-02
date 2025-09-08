const { somarDoisNumeros, subtrairDoisNumeros, multiplicarDoisNumeros, dividirDoisNumeros } = require('../src/calculadora');
const { expect } = require('chai');

describe('Testes da função de soma', function() {

    it('A função deve ser capaz de somar dois números positivos', function() {
        // Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(5, 3);

        // Compara o resultado com valor com o que você espera
        expect(resultadoDaSoma).to.equal(8);
    });

    it('A função deve ser capaz de somar um número positivo e um negativo', function() {
        // Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(50, -15);

        // Compara o resultado com valor que você espera
        expect(resultadoDaSoma).to.equal(35);
    });

    it('A função deve ser capaz de somar dois números negativos', function() {
        // Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(-10, -20);

        // Compara o resultado com o valor que você espera
        expect(resultadoDaSoma).to.equal(-30);
    })

    it('A função deve ser capaz de somar zero a um número', function () {
        // Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(0, 10);

        // Compara o resultado com o valor que você espera
        expect(resultadoDaSoma).to.equal(10);
    })

    it('A função deve ser capaz de somar zero com zero', function () {
        // Coleta o resultado da função
        const resultadoDaSoma = somarDoisNumeros(0, 0);

        // Compara o resultado com o valor que você espera
        expect(resultadoDaSoma).to.equal(0);
    })
});


describe('Testes da função de subtração', function() {

    it('A função deve ser capaz de subtrair dois números positivos', function() {
        // Coleta o resultado da função
        const resultadoDaSubtracao = subtrairDoisNumeros(5, 3);

        // Compara o resultado com valor com o que você espera
        expect(resultadoDaSubtracao).to.equal(2);
    });

    it('A função deve ser capaz de subtrair um número positivo e um negativo', function() {
        // Coleta o resultado da função
        const resultadoDaSubtracao = subtrairDoisNumeros(50, -15);

        // Compara o resultado com valor que você espera
        expect(resultadoDaSubtracao).to.equal(65);
    });

    it('A função deve ser capaz de subtrair dois números negativos', function() {
        // Coleta o resultado da função
        const resultadoDaSubtracao = subtrairDoisNumeros(-10, -20);

        // Compara o resultado com o valor que você espera
        expect(resultadoDaSubtracao).to.equal(10);
    })

    it('A função deve ser capaz de subtrair zero a um número', function () {
        // Coleta o resultado da função
        const resultadoDaSubtracao = subtrairDoisNumeros(10, 0);

        // Compara o resultado com o valor que você espera
        expect(resultadoDaSubtracao).to.equal(10);
    })

    it('A função deve ser capaz de subtrair um número de zero', function () {
        // Coleta o resultado da função
        const resultadoDaSubtracao = subtrairDoisNumeros(0, -5);

        // Compara o resultado com o valor que você espera
        expect(resultadoDaSubtracao).to.equal(5);
    })
});

describe('Testes da função de multiplicação', function() {

    it('A função deve ser capaz de multiplicar dois números positivos', function() {
        // Coleta o resultado da função
        const resultadoDaMultiplicacao = multiplicarDoisNumeros(5, 3);

        // Compara o resultado com valor com o que você espera
        expect(resultadoDaMultiplicacao).to.equal(15);
    });

    it('A função deve ser capaz de multiplicar um número positivo e um negativo', function() {
        // Coleta o resultado da função
        const resultadoDaMultiplicacao = multiplicarDoisNumeros(50, -15);

        // Compara o resultado com valor que você espera
        expect(resultadoDaMultiplicacao).to.equal(-750);
    });

    it('A função deve ser capaz de multiplicar dois números negativos', function() {
        // Coleta o resultado da função
        const resultadoDaMultiplicacao = multiplicarDoisNumeros(-10, -20);

        // Compara o resultado com o valor que você espera
        expect(resultadoDaMultiplicacao).to.equal(200);
    });

    it('A função deve ser capaz de multiplicar um número por zero', function () {
        // Coleta o resultado da função
        const resultadoDaMultiplicacao = multiplicarDoisNumeros(10, 0);

        // Compara o resultado com o valor que você espera
        expect(resultadoDaMultiplicacao).to.equal(0);
    });
});


describe('Testes da função de divisão', function() {

    it('A função deve ser capaz de dividir dois números positivos', function() {
        // Coleta o resultado da função
        const resultadoDaDivisao = dividirDoisNumeros(10, 2);

        // Compara o resultado com valor com o que você espera
        expect(resultadoDaDivisao).to.equal(5);
    });

    it('A função deve ser capaz de dividir um número positivo e um negativo', function() {
        // Coleta o resultado da função
        const resultadoDaDivisao = dividirDoisNumeros(100, -2);

        // Compara o resultado com valor que você espera
        expect(resultadoDaDivisao).to.equal(-50);
    });

    it('A função deve ser capaz de dividir dois números negativos', function() {
        // Coleta o resultado da função
        const resultadoDaDivisao = dividirDoisNumeros(-100, -2);

        // Compara o resultado com o valor que você espera
        expect(resultadoDaDivisao).to.equal(50);
    });

    it('A função deve ser capaz de dividir zero por um número', function () {
        // Coleta o resultado da função
        const resultadoDaDivisao = dividirDoisNumeros(0, 10);

        // Compara o resultado com o valor que você espera
        expect(resultadoDaDivisao).to.equal(0);
    });
});