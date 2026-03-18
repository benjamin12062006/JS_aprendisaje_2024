const carrito = new Set()
carrito.add('Camisa')
carrito.add('Camisas')
carrito.add('Camisass')


console.log(carrito.size)
console.log(carrito.has('Camisa'))


console.log(carrito.delete('Camisass'))
// console.log(carrito)

carrito.forEach((element,index, pertenece) => {
    // console.log(element)
    console.log(pertenece)
});
carrito.clear()
console.log(carrito)


const numeros = [10,20,30,40,50,60,70,80,90,100,20,30]

const noDuplicados = new Set(numeros)
console.log(noDuplicados)
