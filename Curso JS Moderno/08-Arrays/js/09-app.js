
const reproductor = {
    reproducir: function(id) {
        console.log(`Reproduciendo canción id ${id}`);
    },
    pausar: function() {
        console.log('pausando...');
    },
    borrar: function(id) {
        console.log(`Borrando canción con id: ${id}`)
    },
    crearPlaylist:  function (nombre, id){
        return `Se ha creado la playlist "${nombre}" agrega cancion ${id}`},
        
    reproducirPlaylist: function(nombre){
        return `Reproduciendo playlist "${nombre}"`;}
    }


reproductor.reproducir("2"); // Reproduciendo canción id 2
reproductor.reproducir("1"); // Reproduciendo canción id 1
reproductor.pausar(); // pausando...
reproductor.borrar("2"); // Borrando canción con id: 2
reproductor.crearPlaylist('Heavy Metal');
reproductor.reproducirPlaylist('Heavy Metal');