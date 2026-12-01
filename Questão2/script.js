// questao2.js
// Uma papelaria vende cadernos por R$ 12,00. Um cliente comprou 5 unidades e recebeu R$ 8,00 de deconto. Crie variáveis para o preço unitário, quantidade e o desconto. Mostre o subtotal e o valor final.

let preco = 12.00
let cliente = 5
let desconto = 8.00

let subtotal = preco * cliente;
let valorfinal = subtotal - desconto;

console.log(`subtotal: R$ ${subtotal.toFixed(2)}`);
console.log(`Valor final: R$ ${valorfinal.toFixed(2)}`)



