const carrito = new Set();
carrito.add('Camisa');
carrito.add('Disco #1');
carrito.add('Disco #2');
carrito.add('Disco #3');
carrito.add('Disco #3');

// console.log(carrito.has('Camisa'));
// console.log(carrito.delete('Disco #1'));
carrito.forEach((producto,index,pertenece) =>{
    // console.log(producto);
    // console.log(index);
    // console.log(pertenece);
} );
// carrito.clear()
// console.log(carrito.size);


//Del siguiente arreglo elimanr los duplicados
const numeros = [10,20,30,40,50,10,20];
const noDuplicados = new Set(numeros);
// console.log(noDuplicados);


// Solo recibe valores de tipo objeto
const weakSet = new WeakSet();
const cliente = {
    nombre: 'Juan',
    saldo: 100
}
weakSet.add(cliente);
// console.log(weakSet.has(cliente));
weakSet.delete(cliente);
// console.log(weakSet.size);


const cliente2 = new Map();
cliente2.set('nombre','Karen');
cliente2.set('tipo','Premium');
cliente2.set('saldo',3000);
cliente2.set(true,true);
cliente2.set([1],'persona');

// console.log(cliente2.size);
// console.log(cliente2.has('nombre'));
// console.log(cliente2.get('nombre'));
cliente2.delete('nombre');
cliente2.clear();
// console.log(cliente2);


const paciente = new Map([['nombre','paciente'],['habitacion','No definido']]);
paciente.set('nombre','Antonio');
paciente.set('habitacion',400);
paciente.set('habitacion',500);
// console.log(paciente);
// paciente.forEach((datos,index)=>console.log(datos,index));


const producto = {
    idProducto: 10,
}
// No se puede saber su tamaño
const weakMap = new WeakMap();
weakMap.set(producto,'Monitor');
// console.log(weakMap.has(producto));
// console.log(weakMap.get(producto));
weakMap.delete(producto);
// console.log(weakMap);


const Symbol1 = Symbol('Nombre');
const Symbol2 = Symbol('Nombre');
if (Symbol1 === Symbol2) {
    // console.log('Son iguales');
} else {
    // console.log('Son diferentes');
}
// console.log(Symbol1 === Symbol2);
const persona = {};
persona[Symbol1] = 'Juan';
persona[Symbol2] = 'Otro';
persona.nombre = 'Juan';
persona.apellido = 'De la torre';
// console.log(persona);
// console.log(persona[Symbol1]);

// No son iterables
for (let i in persona) {
    // console.log(i);
}
//Descripcion de sumbol
const nombreCliente = Symbol('Nombre del cliente');
const clientes = {};
clientes[nombreCliente] = 'Pedro';
// console.log(clientes);
// console.log(clientes[nombreCliente]);
// console.log(nombreCliente);


function crearCarritoCompras (carrito){
    let i = 0;
    return{
        siguiente:()=>{
            const fin= (i >= carrito.length);
            const valor= (!fin ? carrito[i++] : undefined);
            return {fin,valor};
        }
    }
}

const carrito1 = ['Producto1','Producto2','Producto3'];

const recorrerCarrito = crearCarritoCompras(carrito1);
// console.log(recorrerCarrito.siguiente());
// console.log(recorrerCarrito.siguiente());
// console.log(recorrerCarrito.siguiente());
// console.log(recorrerCarrito.siguiente());


function  *crearGenerador(){
    yield 1;
    yield 'Nombre';
    yield 3+3;
    yield true;
    return 'Generador terminado'
}

const iterador = crearGenerador();
// console.log(iterador);
// console.log(iterador.next());
// console.log(iterador.next().value);
// console.log(iterador.next().done);
// console.log(iterador.next());
// console.log(iterador.next());
// console.log(iterador);

function *nuevoGenerador(carrito){
    for(let i=0;i<carrito.length;i++)
    {
        yield carrito[i];
    }
}

const carrito2 = ['Producto1','Producto2','Producto3','Producto4'];
const iterador2 = nuevoGenerador(carrito2);
// console.log(iterador2.next());
// console.log(iterador2.next());
// console.log(iterador2.next());
// console.log(iterador2.next());
// console.log(iterador2);


const ciudades = ['Londres','New York','Madrid','Paris'];
const ordenes = new Set([123,231,131,102]);
const datos = new Map();
datos.set('nombre','Juan');

for (let entrada of ciudades.entries()){
    console.log(entrada);
}
for (let entrada of ordenes.entries()){
    console.log(entrada);
}
for (let entrada of datos.entries()){
    console.log(entrada);
}

// keys iterador
for (let entrada of ordenes.keys()){
    console.log(entrada);
}
for (let entrada of datos.keys()){
    console.log(entrada);
}
for (let entrada of ciudades.keys()){
    console.log(entrada);
}

// Default
for (let entrada of ciudades){
    console.log(entrada);
}
for (let entrada of ordenes){
    console.log(entrada);
}
for (let entrada of datos) {
    console.log(entrada);
}











































