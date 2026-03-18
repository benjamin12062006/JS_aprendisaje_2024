//Variables selectores
const agregarGasto = document.getElementById('agregar-gasto');
const gasto = document.getElementById('gasto');
const cantidad = document.getElementById('cantidad');
const gastos = document.getElementById('gastos');
const total = document.getElementById('total');
const restantes = document.getElementById('restante');
//\Eventos

eventListeners();
function eventListeners() {
    document.addEventListener('DOMContentLoaded', agregarGastoFuncion);
    agregarGasto.addEventListener('submit', agregarGastofuction);
}


//Clases

class Presupuesto {
    constructor(presupuesto) {
        this.presupuesto = Number(presupuesto);
        this.restante = Number(presupuesto);
        this.gastos = [];
        // console.log(this.gastos);
    }
    //Metodos
    nuevoGasto(gasto) {
        this.gastos =[...this.gastos, gasto];
        this.calcularRestante();
        console.log(this.gastos);
    }

    calcularRestante() {
        const gastado = this.gastos.reduce((total, gasto) => total+ Number(gasto.cantidadGasto), 0);
         this.restante = this.presupuesto - gastado;
        console.log(this.restante);
    }
    actualizarRestante(restante) {
        restantes.textContent = restante;
    }
    eliminarGasto(id) {
        this.gastos = this.gastos.filter(gasto => gasto.id !== id);
        this.calcularRestante();
    }
}

class UserInteface {
    //Metodos
    insertarPresupuesto(cantidad) {
        const {presupuesto, restante} = cantidad;
        total.textContent = presupuesto;
        restantes.textContent = restante;
    }

    imprimirAlerta(mensajes, tipo) {
        const mensaje = document.createElement('div');
        mensaje.classList.add('text-center', 'alert');
        if (tipo === 'error') {
            mensaje.classList.remove('alert-success');
            mensaje.classList.add('alert-danger');

        }else if(tipo === 'correcto'){
            mensaje.classList.remove('alert-danger');
            mensaje.classList.add('alert-success');
        }
        mensaje.textContent = mensajes;
        const primario =document.querySelector('.primario');
        primario.insertBefore(mensaje, agregarGasto);
        setTimeout(() => mensaje.remove(), 3000);
    }

    agregarGastoListado(gastosAgregar) {
        this.limpiarHTML();
        //iterar sobre los gastos
        gastosAgregar.forEach(gastoIteracion => {
            const {nombre, cantidadGasto, id} = gastoIteracion;
            //crear un li
            const nuevoGasto = document.createElement('li');
            nuevoGasto.className = 'list-group-item d-flex justify-content-between align-items-center';
            nuevoGasto.dataset.id = id;
            //agregar el html del gasto
            nuevoGasto.innerHTML = `${nombre} <span class="badge badge-primary badge-pill">${cantidadGasto}</span>`;
            //boton para borrar el gasto
            const btnBorrar = document.createElement('button');
            btnBorrar.classList.add('btn', 'btn-danger', 'borrar-gasto');
            btnBorrar.innerHTML = 'Borrar &times';
            btnBorrar.onclick = () => {
                eliminarGasto(id);
            }
            nuevoGasto.appendChild(btnBorrar);
            //agregar al html
            gastos.appendChild(nuevoGasto);

        })
    }
    limpiarHTML() {
        while (gastos.firstChild) {
            gastos.removeChild(gastos.firstChild);
        }
    }

    comprobarPresupuesto(presupuestoObj) {
        const {presupuesto, restante} = presupuestoObj;
        const divRestante = document.querySelector('.restante');
        //comprobar el 25% del gasto
        if ((presupuesto / 4) > restante) {
            divRestante.classList.remove('alert-success', 'alert-warning');
            divRestante.classList.add('alert-danger');
        } else if ((presupuesto / 2) > restante) {
            divRestante.classList.remove('alert-success', 'alert-danger');
            divRestante.classList.add('alert-warning');
        } else {
            divRestante.classList.remove('alert-danger', 'alert-warning');
            divRestante.classList.add('alert-success');
        }
        if (restante <= 0){
            ui.imprimirAlerta('El presupuesto se ha agotado', 'error');
            agregarGasto.querySelector('button[type="submit"]').disabled = true;
        }else {
            agregarGasto.querySelector('button[type="submit"]').disabled = false;
        }
    }
}

//Instancias
let presupuesto;
const ui = new UserInteface();
//Funciones

function agregarGastoFuncion(e) {
    const presupuestoUsuario = prompt('Cual es tu presupuesto?');

    if(presupuestoUsuario === null || presupuestoUsuario === '' || isNaN(presupuestoUsuario) || presupuestoUsuario <= 0){
        window.location.reload();
    }
     presupuesto = new Presupuesto(presupuestoUsuario);
    console.log(presupuesto);
     ui.insertarPresupuesto(presupuesto);
}

function agregarGastofuction(e) {
    e.preventDefault();
    const nombre = gasto.value;
    const cantidadGasto = cantidad.value;
    if(nombre.trim() === '' || cantidadGasto.trim() === ''){
        ui.imprimirAlerta('Ambos campos son obligatorios', 'error');
        return
    }else if(cantidadGasto <= 0 || isNaN(cantidadGasto) || cantidadGasto > presupuesto.presupuesto || cantidadGasto> presupuesto.restante) {
    ui.imprimirAlerta('Cantidad no valida', 'error');
    return;
    }
    //generar un objeto con el gasto
    const generarGasto = {nombre, cantidadGasto, id: Date.now()};
    //Agregar un nuevo gasto
    presupuesto.nuevoGasto(generarGasto);
    // presupuesto.gastos =[...presupuesto.gastos,generarGasto];

    // imprimir los gasto
    ui.imprimirAlerta('Se agrego correctamente la cantidad del gasto', 'correcto');

    const {gastos, restante} = presupuesto;
    ui.agregarGastoListado(gastos);
    //mostrar el presupuesto restante
    presupuesto.actualizarRestante(restante);

    ui.comprobarPresupuesto(presupuesto);

    agregarGasto.reset();
}

function  eliminarGasto(id) {
    presupuesto.eliminarGasto(id);
    const {gastos, restante} = presupuesto;
    ui.agregarGastoListado(gastos);
    presupuesto.actualizarRestante(restante);
    ui.comprobarPresupuesto(presupuesto);

}










































//
// //Clases
// class Probando1 {
//     constructor(gasto, cantidad) {
//         this._gasto = gasto;
//         this._cantidad = cantidad;
//     }
//
//     // Getters
//     get gasto() {
//         return this._gasto;
//     }
//
//     get cantidad() {
//         return this._cantidad;
//     }
//
//     // Setters
//     set gasto(value) {
//         this._gasto = value;
//     }
//
//     set cantidad(value) {
//         this._cantidad = value;
//     }
//
//     // Static method
//     static descripcion() {
//         return 'Clase Probando1 para gestionar gastos';
//     }
//
//     // Instance method
//     mostrarInformacion() {
//         console.log(`Gasto: ${this._gasto}, Cantidad: ${this._cantidad}`);
//     }
// }
//
// class Probando2 extends Probando1 {
//     constructor(gasto, cantidad) {
//         super(gasto, cantidad);
//         this._muerte = 'muerte';
//     }
//
//     // Getter
//     get muerte() {
//         return this._muerte;
//     }
//
//     // Setter
//     set muerte(value) {
//         this._muerte = value;
//     }
//
//     // Static method
//     static descripcion() {
//         return 'Clase Probando2 que extiende Probando1 y añade la propiedad muerte';
//     }
//
//     // Instance method
//     mostrarInformacionCompleta() {
//         console.log(`Gasto: ${this._gasto}, Cantidad: ${this._cantidad}, Muerte: ${this._muerte}`);
//     }
// }
//
//
//
// // Ejemplo de uso
// const probando1 = new Probando1('Comida', 100);
// probando1.mostrarInformacion();
// console.log(Probando1.descripcion());
//
// const probando2 = new Probando2('Transporte', 50);
// probando2.mostrarInformacionCompleta();
// console.log(Probando2.descripcion());
//
// // Usando getters y setters
// probando2.gasto = 'Educación';
// probando2.cantidad = 200;
// probando2.muerte = 'vida';
// probando2.mostrarInformacionCompleta();
// console.log(probando2.gasto); // Utilizando el getter para gasto
// console.log(probando2.cantidad); // Utilizando el getter para cantidad
// console.log(probando2.muerte); //
//
// console.log(probando1);
// console.log(probando2);