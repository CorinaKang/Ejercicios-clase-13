// Ejercicio 4: Número par o impar 
// Crea una función declarada llamada esPar que reciba un número y devuelva "Es par" 
// si el número es par o "Es impar" si el número es impar. Usa una variable local para guardar el resultado. 

function esPar(a){
    if(a %2 ==0){
        return "Es par."
    }else{
        return "Es impar."
    }
}
let numeroDePrueba = 7;
let resultado = esPar(numeroDePrueba);

console.log(resultado);