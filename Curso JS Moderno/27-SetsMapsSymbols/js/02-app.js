


const weakset = new WeakSet()
const cliente = {
    nombre:'tete',
    saldo:300
}
const nombre = 'JUAN'
weakset.add(cliente)
console.log(weakset)
console.log(weakset.has(cliente))

