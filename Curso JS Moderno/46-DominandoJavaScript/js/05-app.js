function persona (el1, el2){
    console.log(`Mi nombre es ${this.nombre} y estoy aprendiendo ${el1} y ${el2}`);
}

const informacion = {
    nombre: 'Juan'
}

const aprendiendo = ['JavaScript', 'React'];

persona.call(informacion,aprendiendo[0], aprendiendo[1]);

persona.apply(informacion,aprendiendo);


const nuevaFn = persona.bind(informacion,aprendiendo[0], aprendiendo[1]);
nuevaFn();