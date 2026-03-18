import { editando, citaObj} from './variables.js';
import Notificacion from './classes/Notificacion.js';
import AdminCitas from './classes/AdminCitas.js';
import { formularioInput, formulario, pacienteInput, propietarioInput, emailInput, fechaInput, sintomasInput } from './selectores.js';


const adminCitas = new AdminCitas();
function datosCita(e) {
    citaObj[e.target.name] = e.target.value;
    console.log(citaObj)
}

function submitCita(e) {
    e.preventDefault();
    // Validar
    if(Object.values(citaObj).some(input=>input.trim() === '')) {
        new Notificacion({
            texto: 'Todos los campos son obligatorios',
            tipo: 'error'
        })
        return
    }

    if(editando.value){
        adminCitas.editar({...citaObj});      
        new Notificacion({
            texto: 'Cita actualizada correctamente',
            tipo: 'correcto'
        })
        editando.value = false;  
        // {
        //     // // Actualizar la cita existente en el arreglo de citas
        //     // adminCitas.citas = adminCitas.citas.map(cita => 
        //     //     // Esta es una expresión condicional (operador ternario) que se evalúa para cada elemento del array citas.
        //     //     cita.id === citaObj.id ? 
        //     //     // Compara el id del objeto cita actual con el id de citaObj.
        //     //     citaObj : 
        //     //     // Si la condición es verdadera (cita.id === citaObj.id), se devuelve citaObj, reemplazando el objeto cita actual en el nuevo array. Si la condición es falsa, se devuelve el objeto cita original sin cambios.
        //     //     cita
        //     // );
        //     // adminCitas.mostrar();
        //     // formulario.reset();
        //     // reiniciarObjeto();
        //     // editando = false;
        //     // return;

        // }


    }else{
        // Agregar cita
        adminCitas.agregarCita({...citaObj});
        // Mostrar mensaje de éxito
        new Notificacion({
            texto: 'Cita agregada correctamente',
            tipo: 'correcto'
        })
    }
    formularioInput.value = 'Registrar cita';
    formulario.reset();
    reiniciarObjeto();
}


function reiniciarObjeto() {
    // citaObj.paciente = '';
    // citaObj.propietario = '';
    // citaObj.email = '';
    // citaObj.fecha = '';
    // citaObj.sintomas = '';

    Object.assign(citaObj, {
        id: generarId(),
        paciente: '',
        propietario: '',
        email: '',
        fecha: '',
        sintomas: ''
    })
}


function cargarEdicion(cita){
    // Asignar los valores de la cita seleccionada al objeto citaObj
    Object.assign(citaObj, cita);

    // Llenar los campos del formulario con los valores de la cita seleccionada
    pacienteInput.value = cita.paciente;
    propietarioInput.value = cita.propietario;
    emailInput.value = cita.email;
    fechaInput.value = cita.fecha;
    sintomasInput.value = cita.sintomas;
    console.log(citaObj)
    editando.value = true;

    // Cambiar el texto del botón de submit
    formularioInput.value = 'Guardar cambios';
}

function generarId(){
    return Math.random().toString(36).substring(2, 9) + Date.now(); 
}

export {
    datosCita,
    submitCita,
    reiniciarObjeto,
    cargarEdicion,
    generarId
}