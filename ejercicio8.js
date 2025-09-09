// Ejercicio 8: Convertir grados Celsius a Fahrenheit (Ejercicio entrevista) 
// Crea una función expresada llamada convertirCelsiusAFahrenheit que reciba una temperatura en grados Celsius 
// y devuelva la temperatura en Fahrenheit. 

let celsius = 38

const convertirCelsiusAFahrenheit = function (celsius){
    return (celsius * 9/5 + 32)
}
console.log(convertirCelsiusAFahrenheit(celsius))