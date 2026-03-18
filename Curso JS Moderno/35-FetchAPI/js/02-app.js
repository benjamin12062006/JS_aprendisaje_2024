const cararJSONBtn = document.querySelector('#cargarJSON')
cararJSONBtn.addEventListener('click',obtenerDatos)

function obtenerDatos(){
    fetch('data/empleado.json')
    .then(repuesta => repuesta.json())
    .then(resultado =>mostrarHTML(resultado))
}
function mostrarHTML({empresa,id,nombre,trabajo}){
   const contenido = document.querySelector('.contenido')
   contenido.innerHTML= `
        <p>Empleado: ${nombre}</p>
        <p>Empleado: ${empresa}</p>
        <p>Empleado: ${trabajo}</p>
        <p>Empleado: ${id}</p>
    ` 
}