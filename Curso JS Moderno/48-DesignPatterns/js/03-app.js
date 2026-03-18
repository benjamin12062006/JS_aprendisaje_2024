//singleton

let instancia = null

class Persona {
    constructor(nombre, email){

        if(!instancia){
            this.nombre = nombre;
            this.email = email;
            instancia = this;
        }else{
            return instancia;
        }
    }
}

const persona = new Persona('Juan', 'sd@ds.c');
console.log(persona);

const persona2 = new Persona('Juancho', 'belen@ds.c');
console.log(persona2);