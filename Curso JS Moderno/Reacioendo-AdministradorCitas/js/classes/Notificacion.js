import {formulario} from '../selectores.js';
export default class Notificacion {
    constructor({texto, tipo}) {
        this.texto = texto;
        this.tipo = tipo;

        this.mostrar();
    }

    mostrar(){
        // Creando la notificacion con clases de tailwind
        const notificacion = document.createElement('div');
        notificacion.classList.add('bg-red-100', 'border-l-4', 'p-4', 'text-center', 'max-w-sm', 'mx-auto', 'mt-6', 'rounded', 'shadow-lg', 'transition-colors', 'alert');


        // Eliminar alerta duplicadas
        const alertaPrevia = document.querySelector('.alert');
            alertaPrevia?.remove();


        // si es de tipo error agregar un tipo de clase
        this.tipo === 'error' ? notificacion.classList.add('border-red-500') : notificacion.classList.add('bg-green-100', 'border-green-500', 'text-green-700');        
        // Mensaje de error
        notificacion.textContent = this.texto;

        // Insertar en el DOM
        formulario.parentElement.insertBefore(notificacion, formulario);

        setTimeout(()=>{
            notificacion.remove();
        }, 3000)

    }    
}

// export default Notificacion; // Puedes ponerle cualquier nombre a la clase que exportas

// export Notificacion; Tienes que agregar el mismo nombre de la clase que exportas