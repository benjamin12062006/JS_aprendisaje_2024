function Cliente (nombre,saldo){
    this.nombre= nombre;
    this.saldo= saldo;
}
const benja = new Cliente('predro',300);



function formatearCliente(cliente){
    const {nombre, saldo}= cliente;
    return `El cliente ${nombre} tiene un saldo de: ${saldo}`
}
function formatearEmpresa(empresa){
    const {nombre, saldo,categoria}= empresa;
    return `El cliente ${nombre} tiene un saldo de: ${saldo} y pertenese a la categoria:${categoria}`
}



function Empresa(nombre, saldo, categoria){
    this.nombre =nombre
    this.saldo=saldo
    this.categoria=categoria
}
const CCJ =new Empresa('Nico',3900, 'pago');


console.log(formatearCliente(benja));
console.log(formatearEmpresa(  CCJ))