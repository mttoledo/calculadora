'use strict';

const display = document.querySelector('.display');
const botoes = document.querySelectorAll('.buttons button');

const operadores = ['+', '-', 'x', '÷'];

let ultimaFoiOperador = false;

botoes.forEach(botao => {
    botao.addEventListener('click', function() {
        const textoBotao = botao.textContent;
        const displayAtual = display.textContent;

        // Lógica para evitar que o usuário possa continuar digitando em caso de erro
        if (displayAtual === 'Erro' || displayAtual === 'NaN') {
            if (textoBotao !== 'AC') {
                display.textContent = '0';
            }
        
        // Lógica para o botão da vírgula
        } else if (textoBotao === ',') {
            const partes = display.textContent.split(' ');
            const ultimoElemento = partes[partes.length - 1];
    
            if (ultimaFoiOperador) {
                display.textContent += `0${textoBotao}`;
                ultimaFoiOperador = false;
                return;
            }

            if (ultimoElemento.includes(',')) {
                return;
            }
    
            if (display.textContent === '0') {
                display.textContent += textoBotao;
            } else {
                display.textContent += textoBotao;
            }
    
            ultimaFoiOperador = false;
            return;
        
        // Lógica do botão de limpar o display
        } else if (textoBotao === 'AC') {
            display.textContent = '0';
            ultimaFoiOperador = false;
            return;

        // Lógica para o botão de apagar
        } else if (textoBotao === '⌫') {
            let displayContent = display.textContent;
            let novoConteudo = displayContent.slice(0, -1);

            if (novoConteudo === '') {
                novoConteudo = '0';
            }
            
            display.textContent = novoConteudo;
            const conteudoTrim = novoConteudo.trim();
            const partes = conteudoTrim.split(' ');
            const novoUltimoElemento = partes[partes.length - 1];
    
            if (operadores.includes(novoUltimoElemento)) {
                ultimaFoiOperador = true;
            } else {
                ultimaFoiOperador = false;
            }
            return;

        // Lógica do botão de troca de sinal
        } else if (textoBotao === '±') {
            const partes = display.textContent.split(' ');
            const ultimoElemento = partes.pop();
            const ultimoElementoComPonto = ultimoElemento.replace(',', '.');

            if (isNaN(Number(ultimoElementoComPonto)) || ultimoElementoComPonto === '') {
                return;
            }

            const sinalTrocado = String(Number(ultimoElementoComPonto) * -1);
            partes.push(sinalTrocado.replace('.', ',')); // Converte de volta para vírgula
            display.textContent = partes.join(' ');
            return;

         // Lógica do botão de igual
        } else if (textoBotao === '=') {
            if (ultimaFoiOperador) {
                return;
            }
            const resultadoFinal = calcular(display.textContent);
            const resultadoExibido = String(resultadoFinal).replace(/\./g, ',');
            display.textContent = resultadoExibido;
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
    // Lógica para substituir a vírgula por ponto
    const expressaoLimpa = expressao.replace(/,/g, '.');
    const partes = expressaoLimpa.trim().split(' ');
    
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