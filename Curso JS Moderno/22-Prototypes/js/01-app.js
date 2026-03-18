const cliente ={
    nombre:'Benja',
    saldo:'500'
}

function Cliente (nombre,saldo){
    this.nombre= nombre;
    this.saldo= saldo;
}
const benja = new Cliente('predro',300);
console.log(benja)