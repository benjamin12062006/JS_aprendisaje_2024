function *crearGenerado(){
    yield 1;
    yield 'Juan';
    yield 2+2;
    yield true;
    yield false;

}

// const iterador = crearGenerado()
// console.log(iterador.next().value)
// console.log(iterador.next().done)
// console.log(iterador.next().value)
// console.log(iterador.next().done)
// console.log(iterador.next().done)
// console.log(iterador.next().done)
// console.log(iterador)


function *generadorCarrito (carrito){
    for(let i=0; i< carrito.length; i++){
        yield carrito[i]
    }
}
const carrito=['Producto 1', 'Producto 2','Producto 3']
const iterador = generadorCarrito(carrito)

console.log(iterador.next())
console.log(iterador.next())
console.log(iterador.next())
console.log(iterador.next())