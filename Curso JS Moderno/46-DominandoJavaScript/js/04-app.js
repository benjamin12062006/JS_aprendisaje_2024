const usuario={
    nombre: 'Juan',
    edad: 20,
    informacion (){
        console.log(`Desde informacion ${this.nombre}`);
    },
    mascota:{
        nombre: 'Hook',
        edad: 1,
        informacion(){
            console.log(`Desde informacion ${this.nombre}`);
        }
    }
}

usuario.informacion(); //Desde informacion Juan

 usuario.mascota.informacion(); //Desde informacion undefined