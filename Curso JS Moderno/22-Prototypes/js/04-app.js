function Cliente (nombre,saldo){
    this.nombre= nombre;
    this.saldo= saldo;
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






function Persona (nombre, saldo, telefono){
    Cliente.call(this,nombre,saldo)
    this.telefono= telefono;
}

//crear unstacias o heresar prototypes
Persona.prototype = Object.create(Cliente.prototype)

Persona.prototype.constructor = Cliente;
    

    




const pepe = new Persona('Pepe',1600,7173591);
console.log(pepe);
console.log(pepe.nombreClienteSaldo())

Persona.prototype.mostrarTelefono = function(){
    return `El telefono de esta persona  es ${this.telefono}`
}
console.log(pepe.mostrarTelefono());