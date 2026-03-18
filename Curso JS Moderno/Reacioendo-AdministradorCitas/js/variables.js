import { generarId } from "./funciones.js";
// Objeto de cita

export let editando = {
    value: false,
}
export const citaObj = {
    id: generarId(),
    paciente: '',
    propietario: '',
    email: '',
    fecha: '',
    sintomas: ''
}


