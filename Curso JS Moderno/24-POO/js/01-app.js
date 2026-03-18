class Cliente {
    constructor(nombre, saldo){
        this.nombre=nombre;
        this.saldo=saldo;

    }
    mostrarInformacion(){
        return `cliente: ${this.nombre}, tu saldo es de  ${this.saldo}`
    }
    static bienvenida(){
        return `bienvenido al cajero`
    }
}

const juan = new Cliente('peop',400)
console.log(juan.mostrarInformacion())
console.log(juan)
console.log(Cliente.bienvenida())

const Cliente2 = class{
    constructor(nombre, saldo){
        this.nombre=nombre;
        this.saldo=saldo;

    }
    mostrarInformacion(){
        return `cliente: ${this.nombre}, tu saldo es de  ${this.saldo}`
    }
}

const juan2 = new Cliente2('lol',3333)
console.log(juan2.mostrarInformacion())
