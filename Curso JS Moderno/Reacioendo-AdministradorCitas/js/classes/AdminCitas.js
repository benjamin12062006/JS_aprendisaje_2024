import { contenedorCitas } from "../selectores.js";
import { cargarEdicion } from "../funciones.js";
export default class AdminCitas {
    constructor() {
        this.citas = [];
        console.log(this.citas)
    }

    agregarCita(cita) {
        this.citas = [...this.citas, cita];
        console.log(this.citas)
        this.mostrar();
    }

    eliminar(id) {
        this.citas = this.citas.filter(cita => cita.id !== id);
        this.mostrar();
        // console.log(id)
        // console.log(citaObj)
    }

    editar (citaActualizada) {
        this.citas = this.citas.map(cita => cita.id === citaActualizada.id ? citaActualizada: cita);
        this.mostrar();
    }
    mostrar() {
        // Limpiar el html previo
        while (contenedorCitas.firstChild) {
            contenedorCitas.removeChild(contenedorCitas.firstChild);
        }
        if(this.citas.length === 0){
            const mensaje = document.createElement('p');
            mensaje.classList.add('text-center', 'mt-5', 'text-gray-700');
            mensaje.textContent = 'No hay citas, comienza creando una';
            contenedorCitas.appendChild(mensaje);
            return;
        }
        // Iterar sobre el arreglo de citas y mostrar el HTML
        this.citas.forEach(cita => {
            const { paciente, propietario, email, fecha, sintomas } = cita;
    
            const divCita = document.createElement('div');
            divCita.classList.add('mx-5', 'my-10', 'bg-white', 'shadow-md', 'px-5', 'py-10', 'rounded-xl', 'p-3');
    
            const paciente1 = document.createElement('p');
            paciente1.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case');
            paciente1.innerHTML = `<span class="font-bold uppercase">Paciente: </span> ${paciente}`;
    
            const propietario1 = document.createElement('p');
            propietario1.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case');
            propietario1.innerHTML = `<span class="font-bold uppercase">Propietario: </span> ${propietario}`;
    
            const email1 = document.createElement('p');
            email1.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case');
            email1.innerHTML = `<span class="font-bold uppercase">E-mail: </span> ${email}`;
    
            const fecha1 = document.createElement('p');
            fecha1.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case');
            fecha1.innerHTML = `<span class="font-bold uppercase">Fecha: </span> ${fecha}`;
    
            const sintomas1 = document.createElement('p');
            sintomas1.classList.add('font-normal', 'mb-3', 'text-gray-700', 'normal-case');
            sintomas1.innerHTML = `<span class="font-bold uppercase">Síntomas: </span> ${sintomas}`;
            const btnEditar = document.createElement('button');
            btnEditar.id = 'btn-editar';
            btnEditar.classList.add('py-2', 'px-10', 'bg-indigo-600', 'hover:bg-indigo-700', 'text-white', 'font-bold', 'uppercase', 'rounded-lg', 'flex', 'items-center', 'gap-2');
            btnEditar.innerHTML = 'Editar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path></svg>';
            
            // const copia = {...cita};
            const clone = structuredClone(cita);            
            btnEditar.onclick = () =>cargarEdicion(clone);

            const btnEliminar = document.createElement('button');
            btnEliminar.id = 'btn-eliminar';
            btnEliminar.classList.add('py-2', 'px-10', 'bg-red-600', 'hover:bg-red-700', 'text-white', 'font-bold', 'uppercase', 'rounded-lg', 'flex', 'items-center', 'gap-2');
            btnEliminar.innerHTML = 'Eliminar <svg fill="none" class="h-5 w-5" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" viewBox="0 0 24 24" stroke="currentColor"><path d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>';
            // Asigna una función al evento onclick del botón btnEliminar
            btnEliminar.onclick = () => this.eliminar(cita.id);
            // La función flecha asegura que 'this' se refiere al contexto actual
            // Llama al método 'eliminar' pasando 'cita.id' como argumento

            const btns = document.createElement('div');
            btns.classList.add('flex', 'justify-between', 'mt-10');
            btns.appendChild(btnEditar);
            btns.appendChild(btnEliminar);

    
            // Agregar al HTML
            divCita.appendChild(paciente1);
            divCita.appendChild(propietario1);
            divCita.appendChild(email1);
            divCita.appendChild(fecha1);
            divCita.appendChild(sintomas1);
            divCita.appendChild(btns);
            contenedorCitas.appendChild(divCita);
        });
    }


}
