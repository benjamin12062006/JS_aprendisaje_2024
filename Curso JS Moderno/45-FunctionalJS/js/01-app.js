const suma = function (a, b) {
    return a + b;
}
const multiplicar = (a,b)=> a * b;

const resultado = suma;

console.log(resultado(2, 3)); // 5
const sumarMultiplica = fn => fn(20, 10);

console.log(sumarMultiplica(suma)); // 30