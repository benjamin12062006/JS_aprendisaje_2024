
const obtenerNombres = info  =>({
    mostrarNombre(){
        console.log(`Nombre: ${info.nombre}`);
    }
})

const guardarEmail = info =>({
    agregarEmail(email){
        console.log(`Guardando email en ${info.email}`);
        info.email = email;
    }
})
const ObtenerEmail = info =>({
    mostrarEmail(){
        console.log(`Email:${info.email}`);
    }
})
const obtenerEmpresa = info =>({
    mosrtrarEmpresa(){
        console.log(`Empresa: ${info.empresa}`);
    }
})

const obtenerPuesto = info =>({
    mostrarPuestp(){
        console.log(`Puesto: ${info.puesto}`);
    }
})


function Cliente (nombre , email , empresa){
    let info= {
        nombre,
        email,
        empresa
    }
    return Object.assign(
        info,
        obtenerNombres(info),
        guardarEmail(info),
        ObtenerEmail(info),
        obtenerEmpresa(info)
    )
}

function Empleado (nombre , email , puesto){
    let info= {
        nombre,
        email,
        puesto
    }
    return Object.assign(
        info,
        obtenerNombres(info),
        guardarEmail(info),
        ObtenerEmail(info),
        obtenerPuesto(info)
    )
}

const cliente =  Cliente('Juan', null, 'Udemy');
const empleado = Empleado('Pedro', 'sd@core.com', 'Programador');

cliente.mostrarNombre();
cliente.agregarEmail('sd@ds.sd');
cliente.mostrarEmail();
cliente.mosrtrarEmpresa();

empleado.mostrarNombre();
empleado.mostrarPuestp();