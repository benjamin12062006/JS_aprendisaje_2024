class Cliente {
    constructor(nombre, saldo){
        this.nombre=nombre;
        this.saldo=saldo;

    }
    mostrarInformacion(){
        return `cliente: ${this.nombre}, tu patrimonio es de:  ${this.saldo} $`
    }
    static bienvenida(){
        return `bienvenido al cajero`
    }
}

//herencia
class empresa extends Cliente{
    constructor(nombre,saldo,telefono,categoria){
        super(nombre,saldo);
        this.telefono = telefono;
        this.categoria = categoria;
    }
    mostrarInformacion(){
        return `cliente: ${this.nombre}, tu patrimonio es de:  ${this.saldo} el telefono $${this.telefono}`
    }

    static bienvenida(){
        return `bienvenido al cajero de empresa`
    }
}






const juan = new Cliente('peop',400)
const juan2 = new empresa('Organiza_t',400000000,4002525425,'aprendisaje en js')
console.log(juan2.mostrarInformacion())

console.log(Cliente.bienvenida())
console.log(empresa.bienvenida())
