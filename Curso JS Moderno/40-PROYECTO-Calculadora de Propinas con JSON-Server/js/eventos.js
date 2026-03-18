import { guardarCliente } from './funciones.js';
import { cliente } from './variables.js';
import { 
    limpiarHTML,
    calcularSubtotal,
    eliminarProducto,
    mensajePedidoVacio,
    formularioPropinas
} from './funcionesR.js';

const btnGuardaCliente = document.querySelector('#guardar-cliente');
btnGuardaCliente.addEventListener('click', guardarCliente);

function agregarPlatillo(producto){

    //Extraer el pedido actual
    let {pedido}= cliente

    //Revisar si la cantidad es mayor a 0
    if(producto.cantidad >0){

        //comprueba si ya existe un elemento en el array
        if(pedido.some( articulo =>  articulo.id === producto.id )) {
            // Iterar para actualizar la cantidad
            const pedidoActualizado = pedido.map( articulo => {
                if( articulo.id === producto.id ) {
                    articulo.cantidad = producto.cantidad;
                } 
                return articulo;
            });

            // Se asigna al array
            cliente.pedido  = [...pedidoActualizado];
        } else {
            // En caso de que el articulo no exista, es nuevo y se agrega
            cliente.pedido = [...pedido, producto];
        }


        console.log()

    }else{
        //eliminar elementos cuando la cantidad sea cero

        const resultado = pedido.filter( articulo =>articulo.id !== producto.id)
        cliente.pedido=[...resultado]
    }


    limpiarHTML()
    if(cliente.pedido.length){
        actualizarResumen()
    }else{
        mensajePedidoVacio()
    }
    

}

function actualizarResumen() {

    const contenido = document.querySelector('#resumen .contenido');

    const resumen = document.createElement('DIV');
    resumen.classList.add('col-md-6', 'card', 'py-5', 'px-3', 'shadow');

    // Mostrar la Mesa

    const mesa = document.createElement('P');
    mesa.textContent = 'Mesa: ';
    mesa.classList.add('fw-bold');

    const mesaSpan = document.createElement('SPAN');
    mesaSpan.textContent = cliente.mesa;
    mesaSpan.classList.add('fw-normal');
    mesa.appendChild(mesaSpan);

    // Hora
    const hora = document.createElement('P');
    hora.textContent = 'Hora: ';
    hora.classList.add('fw-bold');

    const horaSpan = document.createElement('SPAN');
    horaSpan.textContent = cliente.hora;
    horaSpan.classList.add('fw-normal');
    hora.appendChild(horaSpan);


    // Mostrar los platillos Consumidos!

    const heading = document.createElement('H3');
    heading.textContent = 'Platillos Pedidos';
    heading.classList.add('my-4');
    

    const grupo = document.createElement('UL');
    grupo.classList.add('list-group');

    // Producto pedido
    const { pedido } = cliente;
    pedido.forEach( articulo => {

        const { nombre, cantidad, precio, id } = articulo;

        const lista = document.createElement('LI');
        lista.classList.add('list-group-item');

        const nombreEl = document.createElement('h4');
        nombreEl.classList.add('text-center', 'my-4');
        nombreEl.textContent = nombre;

        const cantidadEl = document.createElement('P');        
        cantidadEl.classList.add('fw-bold');
        cantidadEl.textContent = 'Cantidad: ';

        const cantidadValor = document.createElement('SPAN');
        cantidadValor.classList.add('fw-normal');
        cantidadValor.textContent = cantidad;

        const precioEl = document.createElement('P');
        precioEl.classList.add('fw-bold');
        precioEl.textContent = 'Precio: ';


        const precioValor = document.createElement('SPAN');
        precioValor.classList.add('fw-normal');
        precioValor.textContent = `$${precio}`;

        const subtotalEl = document.createElement('P');
        subtotalEl.classList.add('fw-bold');
        subtotalEl.textContent = 'Subtotal: ';


        const subtotalValor = document.createElement('SPAN');
        subtotalValor.classList.add('fw-normal');
        subtotalValor.textContent = calcularSubtotal(articulo);

        // Botón para Eliminar
        const btnEliminar = document.createElement('BUTTON');
        btnEliminar.classList.add('btn', 'btn-danger');
        btnEliminar.textContent = 'Eliminar Pedido';

        // Funcion para eliminar ese contenido
        btnEliminar.onclick = function() {
            eliminarProducto(id);
        }
        
        // Agregar los Labels a sus contenedores
        cantidadEl.appendChild(cantidadValor)
        precioEl.appendChild(precioValor)
        subtotalEl.appendChild(subtotalValor);


        lista.appendChild(nombreEl);
        lista.appendChild(cantidadEl);
        lista.appendChild(precioEl);
        lista.appendChild(subtotalEl);
        lista.appendChild(btnEliminar);

        grupo.appendChild(lista);

         
    })

    resumen.appendChild(mesa);
    resumen.appendChild(hora);
    resumen.appendChild(heading);
    resumen.appendChild(grupo);
    

    // agregar al contenido
    contenido.appendChild(resumen)

    // Mostrar Calculadora de Propinas
    formularioPropinas();
}



export{
    agregarPlatillo,
    actualizarResumen
}