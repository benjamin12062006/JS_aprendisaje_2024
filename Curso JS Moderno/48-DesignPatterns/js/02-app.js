class Persona {
    constructor(nombre, email){
        this.nombre = nombre;
        this.email = email;
    }
}

class Cliente extends Persona{
    constructor(nombre,email,empresa) {
        super(nombre,email);
        this.empresa = empresa;
    }
}

const cliente = new Cliente ('Juan', 'sd@ds.c', 'Udemy');
console.log(cliente);

const perosna = new Persona('Juan', 'sd@ds.c');
console.log(perosna);