const cliente = 'Luis';

function mostraCliente (){
    const cliente = 'Juan';
    console.log(cliente);
}
mostraCliente();
console.log(cliente);

const ObtenerClietne =()=>{
    const cliente = 'Juan';
    function muestraNombre(){
        console.log(cliente);
    }
    return muestraNombre
}

const nuevoCliente = ObtenerClietne();
nuevoCliente(); // Juan