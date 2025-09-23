'use strict';

const display = document.querySelector('.display');
const botoes = document.querySelectorAll('.buttons button');

const operadores = ['+', '-', 'x', '÷'];
const virgula = ',';

let ultimaFoiOperador = false;

botoes.forEach(botao => {
    botao.addEventListener('click', function() {
        const textoBotao = botao.textContent;

        // Lógica do botão de limpar o display
        if (textoBotao === 'AC') {
            display.textContent = '0';
            ultimaFoiOperador = false;
            return;
            
         // Lógica do botão de igual
        } else if (textoBotao === '=') {
            if (ultimaFoiOperador) {
                return;
            }
            const resultadoFinal = calcular(display.textContent);
            display.textContent = resultadoFinal;
            ultimaFoiOperador = false;
            return;
        
        // Lógica dos operadores
        } else if (operadores.includes(textoBotao)) {
            if (display.textContent === '0' || ultimaFoiOperador) {
                return;
            }
            display.textContent += ` ${textoBotao} `;
            ultimaFoiOperador = true;
            return;

        // Lógica dos números
        } else {
            if (display.textContent === '0') {
                display.textContent = textoBotao;
            } else {
                display.textContent += textoBotao;
            }
            ultimaFoiOperador = false;
            return;
        }
    });
});

// Função para transformar a string gerada em expressão matemática
function calcular(expressao) {
    const partes = expressao.trim().split(' ');
    
    if (partes.length < 3) {
      return expressao;
    }

    let resultado = Number(partes[0]);
    
    for (let i = 1; i < partes.length; i += 2) {
        const operador = partes[i];
        const proximoNumero = Number(partes[i + 1]);

        switch (operador) {
            case '+':
                resultado += proximoNumero;
                break;
            case '-':
                resultado -= proximoNumero;
                break;
            case 'x':
                resultado *= proximoNumero;
                break;
            case '÷':
                // Lógica de proteção contra divisão por zero
                if (proximoNumero === 0) {
                    return 'Erro';
                }
                resultado /= proximoNumero;
                break;
        }
    }
    
    return resultado;
}