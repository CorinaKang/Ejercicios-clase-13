// Ejercicio 10: Factorial de un número (Ejercicio entrevista) 
// Crea una función expresada llamada calcularFactorial que reciba un número y devuelva su factorial.
//  Fórmula del factorial
const prompt = require('prompt-sync')();

let num = parseInt(prompt('Ingrese un número: '));

let calcularFactorial = function (num){
    let resultado = 1

    for(let i=num; i >0; i--){
       resultado = resultado * i
       console.log(`Paso ${num - i + 1}: multiplicando por ${i}. Resultado actual: ${resultado}`);
    }

    return resultado;
}
let resultadoFinal= (calcularFactorial(num));
console.log(`El resultado factorial es ${resultadoFinal}`)


