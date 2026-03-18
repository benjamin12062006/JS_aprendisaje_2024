// // 1) Hacer un programa que sume dos números y muestre el resultado

// // Definimos una función que toma dos números como argumentos y devuelve la suma de ellos
// const sum = (a, b) => a + b;

// // Definimos una función que toma otra función como argumento
// // Esta función devuelve una función que toma dos números y aplica la función original a ellos
// const lift = (fn) => (a, b) => fn(a, b);

// // Utilizamos la función lift para crear una función que sume dos números
// const liftedSum = lift(sum);

// // Probamos la función liftedSum con dos números
// console.log(liftedSum(3, 4)); // 7

// //1) Hacer un programa que sume dos números y muestre el resultado
// let numero1=Number(prompt("Ingrese su primer número"));
// let numero2= Number (prompt('ingrese el segundo valor'));
// let num3= Number(prompt(`el valor es: ${numero1+numero2} `))
// console.log(num3)