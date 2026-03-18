// variables
const contenido = document.getElementById('contenido');
const formulario = document.getElementById('formulario');
const tweet = document.getElementById('tweet');
const listaTweets = document.getElementById('lista-tweets');
let tweets = [];
// Eventos
eventListeners();

function eventListeners(){
    formulario.addEventListener('submit',agregarTweet);

    document.addEventListener('DOMContentLoaded',()=>{
        tweets =JSON.parse(localStorage.getItem('tweets')) || [];
        console.log(tweets);
        crearHTML();
    })
}

// Funciones
function agregarTweet(e){
    e.preventDefault();
    // Donde el usuario escribe
    tweetValue = tweet.value;
    console.log(tweetValue);

    if (tweetValue === '' || tweetValue.trim() === ''){
        mostrarError('Un mensaje no puede ir vacio');
        return;
    }
    const tweetContructor ={
        id: Date.now(),
        tweetValue // es igual a tweetValue: tweetValue
    }
    // Crear un objeto con el tweet
    tweets =[...tweets, tweetContructor];
    console.log(tweets);

    crearHTML();

    //Reiniciar formulario
    formulario.reset();
}



//Mostrar un error en caso de que el tweet este vacio
function mostrarError(mensaje){
    const mensajeError = document.createElement('p');
    mensajeError.textContent =mensaje;
    mensajeError.classList.add('error');

    contenido.appendChild(mensajeError);
    // elimina el mensaje de error despues de 3 segundos
    setTimeout(() => {
        mensajeError.remove();
    }, 3000);

}

function crearHTML(){
    limpiarHTML();
    if(tweets.length > 0){
        tweets.forEach((tweet)=>{
            // Agregar un boton de eliminar
            const btnEliminar = document.createElement('a');
            btnEliminar.classList.add('borrar-tweet');
            btnEliminar.innerText = 'X';
            // añadir la funcion de eliminar
            btnEliminar.onclick =()=>{
                borrarTweet(tweet.id);
            }
            const li = document.createElement('li');
            li.textContent = tweet.tweetValue;
            li.appendChild(btnEliminar);listaTweets.appendChild(li);

        });
    }
    sincronizarStorage()
}

function sincronizarStorage(){
    localStorage.setItem('tweets', JSON.stringify(tweets));

}

function limpiarHTML(){
    while (listaTweets.firstChild){
        listaTweets.removeChild(listaTweets.firstChild);
    }
}


function borrarTweet(id){
    tweets = tweets.filter(tweet => tweet.id !== id);
    crearHTML();
}