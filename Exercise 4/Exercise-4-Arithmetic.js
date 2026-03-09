/*
Camargo Muñoz Jeovani Didier ID: 4911
Exercise 4 — Basic Arithmetic Calculator
*/

function sum(x, y) {
    return x + y
}

function subtract(x, y) {
    return x - y
}

function multiply(x, y) {
    return x * y
}

function divide(x, y) {
    if (y === 0) {
        return "Error: Can't divide by 0."
    }
    return x / y
}
let opcion = prompt("Ingrese una opcion: \n1. Suma \n2. Resta \n3. Multiplicacion \n4. Division")
opcion = parseInt(opcion)
let x, y
if (opcion >= 1 && opcion <= 4) {
    x = parseFloat(prompt("Ingresa el primer numero: "))
    y = parseFloat(prompt("Ingresa el segundo numero: "))
} else{
    console.log("Opcion no valida")
}
switch(opcion){
    case 1:
        console.log(`The result of ${x} + ${y} is ${sum(x, y)}`)
        break
    case 2:
        console.log(`The result of ${x} - ${y} is ${subtract(x, y)}`)
        break
    case 3:
        console.log(`The result of ${x} * ${y} is ${multiply(x, y)}`)
        break
    case 4:
        console.log(`The result of ${x} / ${y} is ${divide(x, y)}`)
        break
    default:
        console.log("Opcion no valida")
}
