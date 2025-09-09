// Ejercicio 1: Área de un triángulo (función declarada) (Ejercicio entrevista) 
// Crea una función declarada llamada calcularAreaTriangulo que reciba dos parámetros: la base y la altura de un triángulo. 
// La función debe devolver el área del triángulo.

const prompt = require('prompt-sync')();

let b = parseInt(prompt('Ingrese la base de su triángulo: '));
let h = parseInt(prompt('Ingrese la altura de su triángulo: '));

function calcularAreaTriangulo (b,h){
    return  (b*h)/2 
}

console.log(`La base de su triángulo es ${b}, su altura es ${h} y su area es ${calcularAreaTriangulo(b,h)}`);
