const sym = Symbol()
const sym2 = Symbol()

if(sym===sym2){
    console.log('no es ')

}else{
    console.log('es')
}

const nombre = Symbol()
const apellido = Symbol()
const persona = {}
persona[nombre] = 'benja';
persona[apellido] = 'R.O';
persona.tipo= 'bajo'
persona.dinero= 3333



console.log(persona)
console.log(persona[nombre])

for (let i in persona){
    console.log(i)
}

const nombreCliente = Symbol('Nombre del cliente')
const cliente= {}

cliente[nombreCliente] = 'Pepito'

console.log(cliente[nombreCliente])
console.log(cliente)