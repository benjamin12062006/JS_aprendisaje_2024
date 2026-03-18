const numero = 20;
const numero2 = "20";

console.log(numero + numero2); // 2020

// Convertir un string a un número
console.log(Number(numero2) + numero); // 40


// Convertir un número a un string
console.log(numero.toString() + numero2); // 2020

const pedido = [1, 2, 3, 4];
console.log(pedido.toString()); // 1,2,3,4
console.log(JSON.stringify(pedido)); // "[1,2,3,4]"