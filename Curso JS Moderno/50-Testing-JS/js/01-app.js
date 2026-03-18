function  suma (a,b) {
    return a + b;
}

function restar(a,b) {
    return a - b;
}
let resultado = suma(2,3);
let esperado = 5;

if (resultado !== esperado) {
    console.error(`El resultado ${resultado} es diferente a lo esperado ${esperado}`);
}else  {
    console.log('La suma es correcta');
}


resultado = restar(10,5);
esperado = 5;

if (resultado !== esperado) {
    console.error(`El resultado ${resultado} es diferente a lo esperado ${esperado}`);
}else  {
    console.log('La resta es correcta');
}