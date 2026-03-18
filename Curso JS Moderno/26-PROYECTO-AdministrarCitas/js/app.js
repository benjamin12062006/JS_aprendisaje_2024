const mascotaInput = document.querySelector('#mascota')
const propirtarioInput = document.querySelector('#propietario')
const telefonoInput = document.querySelector('#telefono')
const fechaInput = document.querySelector('#fecha')
const horaInput = document.querySelector('#hora')
const sintomasInput = document.querySelector('#sintomas')


const formulario = document.querySelector('#nueva-cita')
formulario.addEventListener('submit', nuevaCita)
// const formularioInput = document.querySelector('#nueva-cita button[type="submit"]')

const contenedorCitas = document.querySelector('#citas')

mascotaInput.addEventListener('change', datosCita)
propirtarioInput.addEventListener('change', datosCita)
telefonoInput.addEventListener('change', datosCita)
fechaInput.addEventListener('change', datosCita)
sintomasInput.addEventListener('change', datosCita)
horaInput.addEventListener('change', datosCita)

let editando = false

const citaObj = {
    id:generarId(),
    mascota : '',
    propietario:'',
    telefono:'',
    fecha:'',
    hora:'',
    sintomas:'',  
}
class Notificacion{
    
    constructor({texto, tipo}){
        this.texto = texto
        this.tipo = tipo
        this.mostrar()
    }

    mostrar(){
        const alerta = document.createElement('DIV')
        alerta.classList.add('text-center', 'w-100', 'p-3', 'text-white', 'my-3', 'alert', 'text-uppercase', 'font-weight-bold', 'text-sm')
        
        //elimar
        const alertaPrevia = document.querySelector('.alert')
            alertaPrevia?.remove()


        this.tipo === 'error' ? alerta.classList.add('alert-danger') : alerta.classList.add('alert-success')
        alerta.textContent = this.texto 
        formulario.parentElement.insertBefore(alerta, formulario)

        setTimeout(()=>{
            alerta.remove()
        },5000)
    }
    
}

class AdminCitas {
    constructor(){
       this.citas = []
       console.log(this.citas)
    }

    agregar(cita){
        this.citas = [...this.citas,cita]
        this.mostrar()

    }
    editar (citaActualizada){
        this.citas = this.citas.map(cita => cita.id === citaActualizada.id ? citaActualizada:cita)
        this.mostrar()
    }
    eliminar(id){
        this.citas= this.citas.filter(cita => cita.id !== id)
        this.mostrar()
    }
    mostrar(){
        // Limpiar el HTML
        while (contenedorCitas.firstChild) {
            contenedorCitas.removeChild(contenedorCitas.firstChild)
        }
        if(this.citas.length === 0){
            contenedorCitas.innerHTML = '<ul id="citas" class="list-group lista-citas text-xl mt-5 mb-10 text-center">No hay pacientes</ul>'
            return
        }
        
        // Generando las citas
        this.citas.forEach(cita => {
            const divCita = document.createElement('div');
            divCita.classList.add('mx-3', 'my-4', 'bg-white', 'shadow-sm', 'p-4', 'rounded');
        
            const paciente = document.createElement('p');
            paciente.classList.add('font-weight-normal', 'mb-3', 'text-secondary', 'text-capitalize');
            paciente.innerHTML = `<span class="font-weight-bold text-uppercase">Paciente: </span> ${cita.mascota}`;
        
            const propietario = document.createElement('p');
            propietario.classList.add('font-weight-normal', 'mb-3', 'text-secondary', 'text-capitalize');
            propietario.innerHTML = `<span class="font-weight-bold text-uppercase">Propietario: </span> ${cita.propietario}`;
        
            const email = document.createElement('p');
            email.classList.add('font-weight-normal', 'mb-3', 'text-secondary', 'text-capitalize');
            email.innerHTML = `<span class="font-weight-bold text-uppercase">Telefono: </span> ${cita.telefono}`;
        
            const fecha = document.createElement('p');
            fecha.classList.add('font-weight-normal', 'mb-3', 'text-secondary', 'text-capitalize');
            fecha.innerHTML = `<span class="font-weight-bold text-uppercase">Fecha: </span> ${cita.fecha}`;
            const hora = document.createElement('p');
            hora.classList.add('font-weight-normal', 'mb-3', 'text-secondary', 'text-capitalize');
            hora.innerHTML = `<span class="font-weight-bold text-uppercase">Hora: </span> ${cita.hora}`;
        
            const sintomas = document.createElement('p');
            sintomas.classList.add('font-weight-normal', 'mb-3', 'text-secondary', 'text-capitalize');
            sintomas.innerHTML = `<span class="font-weight-bold text-uppercase">Síntomas: </span> ${cita.sintomas}`;

            const btnEditar = document.createElement('button');
            btnEditar.classList.add('btn', 'btn-primary', 'd-flex', 'align-items-center', 'gap-2','btn-editar');
            btnEditar.innerHTML = 'Editar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>';
            const clone = structuredClone(cita)
            btnEditar.onclick= ()=>cargarEdicion(clone)      

            const btnEliminar = document.createElement('button');
            btnEliminar.classList.add('btn', 'btn-danger', 'd-flex', 'align-items-center', 'gap-2');
            btnEliminar.innerHTML = 'Eliminar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
            btnEliminar.onclick= ()=>this.eliminar(cita.id)

            const contenedorBotones = document.createElement('DIV')
            contenedorBotones.classList.add('flex', 'justify-between', 'mt-10')
            contenedorBotones.appendChild(btnEditar)
            contenedorBotones.appendChild(btnEliminar)

            // Agregar al HTML
            divCita.appendChild(paciente);
            divCita.appendChild(propietario);
            divCita.appendChild(email);
            divCita.appendChild(hora);
            divCita.appendChild(fecha);
            divCita.appendChild(sintomas);
            divCita.appendChild(contenedorBotones)
            contenedorCitas.appendChild(divCita);
        });
             

    }
}




function datosCita(e){
    citaObj[e.target.name] = e.target.value
    console.log(citaObj)
}



const citas = new AdminCitas()
function nuevaCita(e){
    e.preventDefault()
    console.log(citaObj)
    if(Object.values(citaObj).some(valor => valor.trim() === '')){
        console.log('no')
        new Notificacion({
            texto:'Todos los campos son obligatorios',
            tipo:'error'
        })
        
        return
    }

    //retorna valores al editar
    if(editando){
        citas.editar({...citaObj})
        new Notificacion({
            texto:'Guardado Correctamente',
            tipo:'exito'
        })
    }else{
        citas.agregar({...citaObj})
        new Notificacion({
            texto:'Paciente Registrado',
            tipo:'exito'
        })
        
    }
    
    formulario.reset()
    reiniciarObjeto()
    formulario.querySelector('button[type="submit"]').textContent = 'CREAR CITA';
    editando =false
    }

function reiniciarObjeto() {
    // Reiniciar el objeto
    // citaObj.mascota = '';
    // citaObj.propietario = '';
    // citaObj.telefono = '';
    // citaObj.fecha = '';
    // citaObj.hora = '';
    // citaObj.sintomas = '';
    Object.assign(citaObj,{
        id:generarId(),
        mascota : '',
        propietario : '',
        telefono : '',
        fecha : '',
        hora : '',
        sintomas : '',
    })


}


function generarId(){
    return Math.random().toString(36).substring(2) + Date.now()
}


function cargarEdicion(cita){
    Object.assign(citaObj, cita)

    // Reiniciar el objeto
    mascotaInput.value = cita.mascota
    propirtarioInput.value = cita.propietario
    telefonoInput.value = cita.telefono
    fechaInput.value = cita.fecha
    horaInput.value = cita.hora
    sintomasInput.value = cita.sintomas
    editando=true

    formulario.querySelector('button[type="submit"]').textContent = 'Guardar Cambios';
}
    
    //UNA FORMA DE VALIDAR
    // const {mascota,propietario,fecha,hora,sintomas}=citaObj
    // if(mascota.trim() === '' || propietario.trim() === ''){
        //     console.log('no')
        //     return
        // }
        // console.log('nofd')
    


