// questao4.js
// Use a variável temperatura com valor 30. Mostre a seguinte classificação:
// <20 - Frio
// >=20 até 29 - agradável
// >30 Quente
// use if, else if e else.
// Teste também 19 e 20

let temp = 30

if (temp < 20){
    console.log("Frio")
} else if (temp >= 20 && temp <= 29){
    console.log("Agradavel")
} else {
    console.log("Quente")
}