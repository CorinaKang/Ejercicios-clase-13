// Ejercicio 7: Mensaje según la hora 
// Declara una variable global llamada horaActual (puedes asignarle un valor fijo). 
// Crea una función declarada llamada mostrarSaludo que imprima "Buenos días" si la hora es menor a 12, 
// "Buenas tardes" si es menor a 18, o "Buenas noches" en cualquier otro caso. 

let horaActual = 23;

function mostrarSaludo(hora) {
    if (hora <= 12) {
        console.log("Buenos dias");
    } else if (hora > 12 && hora <= 18){
        console.log("Buenas tardes");
    } else {
        console.log("Buenas noches");
    }
}

mostrarSaludo(horaActual);