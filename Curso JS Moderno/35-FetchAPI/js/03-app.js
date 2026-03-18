document.addEventListener('DOMContentLoaded',obtenerDatos)

const cargaJson = document.querySelector('#cargarJSONArray')
cargaJson.addEventListener('click',obtenerDatos)

function obtenerDatos(){
    const url = 'data/empleados.json'
    fetch(url)
    .then(respuesta => respuesta.json())
    .then(resultado => mostrarHTML(resultado))
}
function mostrarHTML(empleados){
    const contenido = document.querySelector('.contenido')
    let html= '';
    empleados.forEach(empleado => {
        const {id, nombre, empresa,trabajo}= empleado;
        html+= `
        <p>Empleado: ${nombre}</p>
        <p>Empleado: ${empresa}</p>
        <p>Empleado: ${trabajo}</p>
        <p>Empleado: ${id}</p>
        `
    });
    contenido.innerHTML = html;
}