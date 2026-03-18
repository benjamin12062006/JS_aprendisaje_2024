let DB

document.addEventListener('DOMContentLoaded', ()=>{
    crmDB()

    setTimeout(()=>{
        crearCliente()
    },3000)
})

function crmDB(){
    //base de datos
    let crmDB = window.indexedDB.open('crm',1)
    crmDB.onerror= function(){
        console.log('Hubo un error al crear BD')
    }
    crmDB.onsuccess = function(){
        console.log('base de datos creada')
        DB = crmDB.result;
    }
    crmDB.onupgradeneeded = function(e){
        const db = e.target.result

        const objectStore = db.createObjectStore('crm',{
            keyPath: 'crm',
            autoIncrement: true

        })
        objectStore.createIndex('nombre','nombre',{unique: false})
        objectStore.createIndex('email','email',{unique: true})
        objectStore.createIndex('telefono','telefono',{unique: false})

        console.log('Columnas creadas')
    }

}

function crearCliente(){
    let transaction=  DB.transaction(['crm'], 'readwrite')
    transaction.oncomplete = function(){
        console.log('Transaccion complete')
    }
    transaction.onerror = function(){
        console.log('Transaccion error')
    }
    const objectStore = transaction.objectStore('crm')

    const nuevoCliente ={
        telefono:343434,
        nombre: 'Kami',
        email: 'Maya@Kami.sat'
    }
    const peticion = objectStore.add(nuevoCliente)
    console.log(peticion)
    
}





function deleteDB(){
    let deleteRequest = window.indexedDB.deleteDatabase('crm');

    // deleteRequest.onerror = function() {
    //     console.log('Error al eliminar la base de datos');
    // };

    deleteRequest.onsuccess = function() {
        console.log('Base de datos eliminada exitosamente');
    };

    // deleteRequest.onblocked = function() {
    //     console.log('La eliminación de la base de datos fue bloqueada');
    // };
}