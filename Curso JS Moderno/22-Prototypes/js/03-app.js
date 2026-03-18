function Cliente (nombre,saldo){
    this.nombre= nombre;
    this.saldo= saldo;
}

function Empresa(nombre, saldo, categoria){
    this.nombre =nombre
    this.saldo=saldo
    this.categoria=categoria
}




Cliente.prototype.tipoCliente = function(){
    let tipo;
    if(this.saldo > 200){
        tipo ='Gold';

    }else if(this.saldo>100){
        tipo ='Platium';
    }else{
        tipo = 'Normal';
    }
    return tipo;
}

Cliente.prototype.nombreClienteSaldo = function(){
    return `Nombre: ${this.nombre}, Saldo: ${this.saldo}, tipo de cliente: ${this.tipoCliente()}`
}

Cliente.prototype.retirarSaldo = function(retira){
    this.saldo -=retira
}



//Instanciarlo
const benja = new Cliente('predro',300);
console.log(benja)
console.log(benja.nombreClienteSaldo());
benja.retirarSaldo(120);
console.log(benja.nombreClienteSaldo());

const CCJ =new Empresa('Nico',3900, 'pago');