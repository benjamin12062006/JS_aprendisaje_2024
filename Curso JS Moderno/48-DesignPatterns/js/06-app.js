// modulo1.hola();
// console.log(nombre);
// console.log(modulo1.apellido);

class Persona {
    constructor(nombre, apellido) {
        this.nombre = nombre;
        this.apellido = apellido;
    }
}

class Cliente extends Persona {
    constructor(nombre, apellido, empresa) {
        super(nombre, apellido);
        this.empresa = empresa;
    }
}

const funcionePersona = {
    mostrarInformacion() {
        console.log(`Nombre: ${this.nombre} Apellido: ${this.apellido}`);
    },
    mostrarNombre() {
        console.log(`Mi nombre es ${this.nombre}`);
    }
}

Object.assign(Persona.prototype, funcionePersona);
Object.assign(Cliente.prototype, funcionePersona);

const cliente = new Persona('Juan', 'Perez');
console.log(cliente);

cliente.mostrarInformacion(cliente);

const cliente2 = new Cliente('Karen', 'Perez', 'Google');
cliente2.mostrarNombre()