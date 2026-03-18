
function Cliente (nombre, saldo) {
    this.nombre = nombre;
    this.saldo = saldo;
}

Cliente.prototype.tipoCliente = function (){
    let tipo;

        if(this.saldo > 1000){
            tipo = 'Gold';
        } else if(this.saldo > 500){
            tipo = 'Platinum';
        } else {
            tipo = 'Normal';
        }

        return tipo;
}

const Pedro = new Cliente('Pedro', 6000);

// console.log(Pedro.tipoCliente());

// Métodos comunes
Cliente.prototype.nombreClienteSaldo = function (){
    return `Nombre: ${this.nombre}, Saldo: ${this.saldo}, Tipo Cliente: ${this.tipoCliente()}`;
}
// console.log(Pedro.nombreClienteSaldo());

Cliente.prototype.retiraSaldo = function(retira){
    this.saldo -= retira;
}

Pedro.retiraSaldo(2000);
// console.log(Pedro.nombreClienteSaldo());
// console.log(Pedro);

function Persona(nombre, saldo, telefono){
    // Cliente.call(this, nombre, saldo);
    Cliente.call(this,nombre,saldo);
    this.telefono = telefono;
}

Persona.prototype = Object.create(Cliente.prototype);
Persona.prototype.constructor = Cliente;
const juan = new Persona('Juan', 5000, 123456789);
console.log(juan.nombreClienteSaldo());

Persona.prototype.mostrarTelefono = function (){
    return `El telefono de esta persona es ${this.telefono}`;
}

console.log(juan.mostrarTelefono());

console.log(juan);

















