// Una nota muy importante es que en la consola los números se muestran de diferente color cuando es número que cuando es un string que representa un número

const numero6 = 20;
const numero7 = "20";

// Crear Números

const numero1 = 30;
const numero2 = 20;
const numero3 = 20.20;
const numero4 = .10213;
const numero5 = -3;


console.log(numero1); // 30
console.log(numero2); // 20
console.log(numero3); // 20.2
console.log(numero4); // 0.10213
console.log(numero5); // -3
console.log(numero6); // 20 (aunque sea un número, se mostrará como string)
console.log(numero7); // 20
// Number {20}
// Otra forma de crear número 

const numero8 = new Number(20);
console.log(numero8);

const numero9 = new Number(20);
console.log(numero9.value); // 20