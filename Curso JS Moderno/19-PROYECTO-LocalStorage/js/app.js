const listaTweets = document.querySelector('#lista-tweets');
 const formulario = document.querySelector('#formulario')
 let tweets = [];

eventListeners();
 function eventListeners (){
    //cusndo el usuario agregue un nuevo tweet
    formulario.addEventListener('submit',agregarTweet)
    //cuando el documnteo este listo
    document.addEventListener('DOMContentLoaded',()=>{
        tweets =JSON.parse(localStorage.getItem('tweets') || []); //busca los elemetnos localstrage y si no existe muestra array vacio
        crearHTML();//manda a crear el Html del tweet que existe en local storage y si np np hay nada
    });
 }

 function agregarTweet(e){
    e.preventDefault();

    const tweet = document.querySelector('#tweet').value;
    if(tweet ===''){
        mostrarError('Un mensaje no puede ir vacio')
        return;
    }
    const tweetObj = {
        id:Date.now(),
        tweet//tweet:tweet
    }
    tweets = [...tweets, tweetObj];
    crearHTML();
    //reinicioando el formulario
    formulario.reset();
 }


 function mostrarError (error){
    const mensajeError = document.createElement('p');
    mensajeError.textContent=error;
    mensajeError.classList.add('error');
    
    const contenido = document.querySelector('#contenido');
    contenido.appendChild(mensajeError);
    setTimeout(()=>{
        mensajeError.remove();
    }, 3000);
 }

 function crearHTML(){
    limpiarHTML()
    if(tweets.length > 0){
        tweets.forEach(tweet =>{
            //Agregar un boton de eliminar

            const btnEliminar = document.createElement('a');
            btnEliminar.classList.add('borrar-tweet')
            btnEliminar.innerText='X'

            //aňadir funcion eliminar X
            btnEliminar.onclick = ()=>{
                borrarTweet(tweet.id);
            }

            //crear html
            const li = document.createElement('li')
            li.innerText=tweet.tweet //aňade tweet al li
            li.appendChild(btnEliminar)
            listaTweets.appendChild(li);//aňade en la lista tweets
        })
    }
    sincronizarStorage();
 }
//agrega los tweets actuales a localstorage
function sincronizarStorage(){
    localStorage.setItem('tweets',JSON.stringify(tweets)) //muestra el arreglo aňadido en tweets
}

function borrarTweet(id){ //seleccionamos a tweet.id de forEach(tweet
    tweets = tweets.filter(tweet => tweet.id !== id) //los id menos el seleccionado
    crearHTML()
}


 function limpiarHTML(){
    while(listaTweets.firstChild){
        listaTweets.removeChild(listaTweets.firstChild)
    }
 }
 