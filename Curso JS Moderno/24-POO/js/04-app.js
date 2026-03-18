class Cliente {

    #nombre;

    setNombre(nombre){
        this.#nombre = nombre;
    }
    getNombre(){
        return this.#nombre
    }
}

const pepe = new Cliente();
pepe.setNombre('troleada');
console.log(pepe.getNombre())

