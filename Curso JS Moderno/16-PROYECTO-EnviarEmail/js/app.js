document.addEventListener('DOMContentLoaded', function() {
    // Objeto para almacenar los datos del formulario
    const email = {
        email: '',   // Campo para el email principal
        cc: '',      // Campo para el email CC
        asunto: '',  // Campo para el asunto
        mensaje: ''  // Campo para el mensaje
    };

    // Selección de los elementos del formulario
    const inputEmail = document.querySelector('#email');  // Campo de entrada para el email principal
    const inputCC = document.querySelector('#cc');        // Campo de entrada para el email CC
    const inputAsunto = document.querySelector('#asunto');  // Campo de entrada para el asunto
    const inputMensaje = document.querySelector('#mensaje');  // Campo de entrada para el mensaje
    const formulario = document.querySelector('#formulario');  // Elemento del formulario
    const btnSubmit = document.querySelector('#formulario button[type="submit"]');  // Botón de envío
    const btnReset = document.querySelector('#formulario button[type="reset"]');  // Botón de reseteo
    const spinner = document.querySelector('#spinner');  // Elemento del spinner de carga

    // Añade eventos 'blur' para validar cada campo cuando pierde el foco
    inputEmail.addEventListener('blur', validar);  
    inputCC.addEventListener('blur', validar);
    inputAsunto.addEventListener('blur', validar);
    inputMensaje.addEventListener('blur', validar);

    // Evento para manejar el envío del formulario
    formulario.addEventListener('submit', enviarEmail);

    // Evento para manejar el reseteo del formulario
    btnReset.addEventListener('click', function(e) {
        e.preventDefault();  // Evita el comportamiento por defecto del botón reset
        restFormulario();    // Resetea el formulario y el objeto email
    });

    // Función para enviar el email
    function enviarEmail(e) {
        e.preventDefault();  // Evita el envío por defecto del formulario
        spinner.classList.add('flex');   // Muestra el spinner
        spinner.classList.remove('hidden');  // Asegura que el spinner esté visible
        console.log("Datos enviados:", email.mensaje);  // Muestra los datos enviados en la consola
        setTimeout(() => {
            spinner.classList.remove('flex');   // Oculta el spinner después de 3 segundos
            spinner.classList.add('hidden');    // Asegura que el spinner esté oculto
            restFormulario();   // Resetea el formulario y el objeto email

  

            // Crea y muestra un mensaje de éxito
            const alertaExito = document.createElement('P');
            alertaExito.classList.add('bg-green-500', 'text-white', 'p-2', 'mt-10', 'text-center', 'rounded-lg', 'font-bold', 'text-sm', 'uppercase');
            alertaExito.textContent = 'Mensaje enviado correctamente';
            formulario.appendChild(alertaExito);

            // Elimina el mensaje de éxito después de 3 segundos
            setTimeout(() => {
                alertaExito.remove();
            }, 3000);
        }, 3000);
    }

    // Función para validar los campos del formulario
    function validar(e) {
        // Verifica si el campo está vacío y no es el campo 'cc'
        if (e.target.value.trim() === '' && e.target.id !== 'cc') {
            mostrarAlerta(`El campo ${e.target.id} es obligatorio`, e.target.parentElement);
            email[e.target.name] = '';  // Limpia el campo en el objeto email
            comprobarEmail();  // Comprueba si el formulario es válido
            return;
        }
        // Valida el formato del email y del campo 'cc'
        if ((e.target.id === 'email' || e.target.id === 'cc') && !validarEmail(e.target.value)) {
            mostrarAlerta(`El email no es válido`, e.target.parentElement);
            email[e.target.name] = '';  // Limpia el campo en el objeto email
            comprobarEmail();  // Comprueba si el formulario es válido
            return;
        }
        // Si no hay errores, limpia las alertas y actualiza el objeto email
        limpiarAlerta(e.target.parentElement);
        email[e.target.name] = e.target.value.trim().toLowerCase();
        comprobarEmail();  // Comprueba si el formulario es válido
    }

    // Función para mostrar una alerta de error
    function mostrarAlerta(mensaje, referencia) {
        limpiarAlerta(referencia);  // Limpia alertas previas

        const error = document.createElement('P');
        error.textContent = mensaje;
        error.classList.add('bg-red-600', 'text-white', 'p-2', 'text-center');

        referencia.appendChild(error);  // Añade la alerta al DOM
    }

    // Función para limpiar alertas de error
    function limpiarAlerta(referencia) {
        const alerta = referencia.querySelector('.bg-red-600');
        if (alerta) {
            alerta.remove();  // Elimina la alerta si existe
        }
    }

    // Función para validar el formato del email
    function validarEmail(email) {
        const regex = /^\w+([.-_+]?\w+)*@\w+([.-]?\w+)*(\.\w{2,10})+$/;
        const resultado = regex.test(email);  // Verifica si el email cumple con la expresión regular
        console.log(resultado);  // Muestra el resultado de la validación en la consola
        return resultado;
    }

    // Función para comprobar si todos los campos del formulario son válidos
    function comprobarEmail() {
        // Verifica si algún campo obligatorio del objeto email está vacío o si el campo 'cc' tiene un email inválido
        if (email.email === '' || email.asunto === '' || email.mensaje === '' || (email.cc !== '' && !validarEmail(email.cc))) {
            btnSubmit.classList.add('opacity-50');  // Añade una clase para deshabilitar el botón
            btnSubmit.disabled = true;  // Deshabilita el botón de enviar
            return;
        }
        btnSubmit.classList.remove('opacity-50');  // Elimina la clase de deshabilitado
        btnSubmit.disabled = false;  // Habilita el botón de enviar
    }

    // Función para resetear el formulario y el objeto email
    function restFormulario() {
        email.email = '';  // Resetea el campo email en el objeto email
        email.cc = '';     // Resetea el campo cc en el objeto email
        email.asunto = ''; // Resetea el campo asunto en el objeto email
        email.mensaje = ''; // Resetea el campo mensaje en el objeto email
        formulario.reset(); // Resetea el formulario en el DOM
        comprobarEmail(); // Comprueba si el formulario es válido
    }
});


