//Variables y selectores

const formulario = document.querySelector('#agregar-gasto')
const gastoListo = document.querySelector('#gastos ul')

//EVENTOS

eventListeners()
function eventListeners(){
    document.addEventListener('DOMContentLoaded',preguntarPresupuesto)
    formulario.addEventListener('submit',agregarGasto)
}


//CLASES

class Presupuesto {
    constructor(presupuesto){
        this. presupuesto=Number(presupuesto) ;
        this.restante = Number(presupuesto);
        this.gastos =[] ;
    }

    nuevoGasto(gasto){
        this.gastos=[...this.gastos, gasto]
        this.calcularRestante()

    }
    calcularRestante (){
        const gastado = this.gastos.reduce((total,gasto)=> total +gasto.cantidad, 0)
        this.restante =this.presupuesto - gastado

    }
    eliminarGasto(id){
        this.gastos = this.gastos.filter(gasto => gasto.id !== id)
        this.calcularRestante();
    }
}


class UI{
    insertarPresupuesto(cantidad){
        //extramemos valores de preguntarPresupuesto
        const {presupuesto,restante}=cantidad;
        //Agregar al Html 
        document.querySelector('#total').textContent=presupuesto;
        document.querySelector('#restante').textContent=restante;

    }
    imprimirAlert(mensaje, tipo){
        //crear div
        const divMensaje=document.createElement('div')
        divMensaje.classList.add('text-center','alert')

        if(tipo === 'error'){
            divMensaje.classList.add('alert-danger');
        }else {
            divMensaje.classList.add('alert-success')
        }
        
        //mensaje de error
        divMensaje.textContent=mensaje

        //insetar en el html
        document.querySelector('.primario').insertBefore(divMensaje,formulario)

        //     Quitar html
        setTimeout(() => {
           divMensaje.remove()
        }, 3000);
    }
    mostrarGastos(gastos){
        this.limpiarHTML();//elimina html previo

        //iterar sobre los gastos
        gastos.forEach(gasto => {

            const {nombre, cantidad, id}=gasto

            //crear un li
            const nuevoGasto = document.createElement('li');
            nuevoGasto.className = 'list-group-item d-flex justify-content-between align-items-center'
            nuevoGasto.dataset.id=id;
            
            //agregar el html del gasto
            nuevoGasto.innerHTML = ` ${nombre}
            <span class="badge badge-primary badge-pill">$${cantidad} </>
            `
            //Boton para borrar el gasto
            const btnBorrar = document.createElement('button')
            btnBorrar.classList.add('btn','btn-danger','borrar-gasto')
            btnBorrar.innerHTML='Borrar &times;'

            btnBorrar.onclick=()=>{
                eliminarGasto(id);
            }

            nuevoGasto.appendChild(btnBorrar)
            //agergar al html
            gastoListo.appendChild(nuevoGasto)


        });
    }
    actualizarRestante(restante){
        document.querySelector('span#restante').textContent=restante;
    }
    
    comprobarPresupuesto(presupuestoObj){
        const {presupuesto, restante}=presupuestoObj;
        const restanteDiv= document.querySelector('.restante')
        if((presupuesto/4) > restante){
            restanteDiv.classList.remove('alert-success','alert-warning')
            restanteDiv.classList.add('alert-danger')        
        } else if((presupuesto/2)>restante){
            restanteDiv.classList.remove('alert-success','alert-danger')
            restanteDiv.classList.add('alert-warning')  
        }else{
            restanteDiv.classList.remove('alert-warning','alert-danger')
            restanteDiv.classList.add('alert-success')  
        }
        if(restante <=0){
            ui.imprimirAlert('el presupuesto se ha agotado', 'error');
            formulario.querySelector('button[type="submit"]').disabled = true
        }
    }
        
        limpiarHTML(){
            while(gastoListo.firstChild){ //CUANDO gastos listado tenga algo se ejecuta
                gastoListo.removeChild(gastoListo.firstChild);
            }
        };
}


//INSTANCIAR
const ui = new UI()
let presupuesto;

//FUNCIONES
function preguntarPresupuesto(){
    const presupuestoUsuario= prompt('cual es tu presupuesto?')

    if (presupuestoUsuario === '' || presupuestoUsuario===null || isNaN(presupuestoUsuario)|| presupuestoUsuario <= 0){//como se deben mostrar los valores
        window.location.reload(); //repetir la pagina si no a rellenado nada
    }

    //Presupuesto valido
    presupuesto = new Presupuesto (presupuestoUsuario)
    ui.insertarPresupuesto(presupuesto)
}

function agregarGasto(e){
    e.preventDefault();


    //leer los datos de formulario
    const nombre= document.querySelector('#gasto').value;
    const cantidad = Number( document.querySelector('#cantidad').value);

    //validar
    if(nombre ==='' || cantidad===''){
        ui.imprimirAlert('Ambos campos deben de ser obligatorios', 'error')
    }else if(cantidad <= 0 || isNaN(cantidad)){
        ui.imprimirAlert('Cantidad no Valida','error')
        return;
    }
    //generar un objeto con el gasto
    const gasto ={nombre,cantidad, id:Date.now()}

    //ande un nuevo gasto
    presupuesto.nuevoGasto(gasto)
    ui.imprimirAlert('Gasto Agregado Correctamente')

  
    //imprimir los gastos
    const {gastos,restante}=presupuesto
    ui.mostrarGastos(gastos);
    ui.actualizarRestante(restante);
    ui.comprobarPresupuesto(presupuesto);

    //reinicio el formulario
    formulario.reset()
}


function eliminarGasto (id){
    presupuesto.eliminarGasto(id)
    const {gastos,restante}=presupuesto
    ui.mostrarGastos(gastos)
    ui.actualizarRestante(restante);
    ui.comprobarPresupuesto(presupuesto);
}
// function limpiat