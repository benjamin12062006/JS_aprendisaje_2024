 import { getCliente, setCliente, categorias } from "./variables.js"
import { agregarPlatillo } from "./eventos.js"
 function guardarCliente() {
    // const {mesa, hora}= cliente
    const mesa = document.querySelector('#mesa').value
    const hora = document.querySelector('#hora').value

    const camposVacios = [mesa, hora].some(campo=> campo ==='')

    if(camposVacios){

        const existeAlerta = document.querySelector('.invalid-feedback')

        if(!existeAlerta){
            const alerta = document.createElement('DIV')
            alerta.classList.add('invalid-feedback', 'd-block', 'text-center');
            alerta.textContent = 'Todos los campos son obligatorios';
            document.querySelector('.modal-body form').appendChild(alerta)
            setTimeout(() => {
                alerta.remove();
            }, 3000);
        }
        return
    }
    // console.log('Todos los campos estan llenos')
    
    //Asignar datos del formulario al cliente
    let cliente = getCliente();
    cliente = { ...cliente, mesa, hora };
    setCliente(cliente);

    // console.log(cliente);

    //Ocultar Modal
    var modalFormulario = document.querySelector('#formulario');
    var modal = bootstrap.Modal.getInstance(modalFormulario);
    modal.hide();

    mostrarSecciones()

    //Obtener resultados de la API
    obtenerPlatillos()
}


function mostrarSecciones() {
    const seccionesOcultas = document.querySelectorAll('.d-none');
    seccionesOcultas.forEach(seccion => seccion.classList.remove('d-none'));
}

function obtenerPlatillos(){
    const url = `http://localhost:3000/platillos`

    fetch(url)
        .then(respuesta => respuesta.json())
        .then(resultado => mosatrarPlatillos(resultado))
        .catch(error => console.log(error))
}
function mosatrarPlatillos(platillos){
    const contenido = document.querySelector('#platillos .contenido')


    platillos.forEach(platillo=>{
        const row = document.createElement('DIV');
        row.classList.add('row', 'border-top' );

    
        const nombre = document.createElement('DIV');
        nombre.classList.add('col-md-4', 'py-3');
        nombre.textContent = platillo.nombre;

        const precio = document.createElement('DIV');
        precio.classList.add('col-md-3', 'py-3', 'fw-bold');
        precio.textContent = `$${platillo.precio}`;

        const categoria = document.createElement('DIV');
        categoria.classList.add('col-md-3', 'py-3');
        categoria.textContent = categorias[platillo.categoria];

        const inputCantidad = document.createElement('INPUT')
        inputCantidad.type= 'number'
        inputCantidad.min=0
        inputCantidad.value=0
        inputCantidad.id=`prducto-${platillo.id}`
        inputCantidad.classList.add('form-control')

        //Funcion que detecta la cantidad del platillo que se esta agregando
        inputCantidad.onchange = function(){
            const cantidad= parseInt(inputCantidad.value );
            console.log(cantidad)
            agregarPlatillo({...platillo, cantidad})
        }



        const agregar = document.createElement('DIV')
        agregar.classList.add('col-md-2')
        agregar.appendChild(inputCantidad)

        row.appendChild(nombre);
        row.appendChild(precio);
        row.appendChild(categoria);
        row.appendChild(categoria);
        row.appendChild(agregar);
        contenido.appendChild(row)
    })
}






export{
    guardarCliente,
    mostrarSecciones
}