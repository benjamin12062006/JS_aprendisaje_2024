const suma = (a, b,c) => a + b +c ;

const parcial = a => (a,b)=> suma(a,b,c)
const primerNumero = parcial(5);
const resultado = primerNumero(4,5);
console.log(resultado); // 14

const parcial = a => b=> c=> suma(a,b,c)

const primerNumero = parcial(5);
const segundoNumero = primerNumero(4);
const resultado = segundoNumero(5);
console.log(resultado); // 14
const resultadoParcial = parcial(5)(4)(5);
console.log(resultadoParcial); // 14