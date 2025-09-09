// Ejercicio 2: Número mayor (función expresada) 
// Crea una función expresada llamada encontrarMayor que reciba dos números como parámetros y devuelva el número mayor. 

let encontrarMayor = function (a,b){
    if (a>b){
        return(a);
    }else 
        return(b);  
}

let numero1 = 5;
let numero2 = 9;
let elMayor = encontrarMayor(numero1, numero2);
console.log(`El número mayor entre ${numero1} y ${numero2} es: ${elMayor}`);
