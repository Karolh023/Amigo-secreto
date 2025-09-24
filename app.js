// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

//Asignar variables
let listaAmgigos = [];

function agregarAmigo (){
    const amigoNuevo = (document.getElementById('amigo').value);
    
    const nombreAmigo = amigoNuevo.trim();
    const listaAmigoSecreto = nombreAmigo.charAt(0).toUpperCase()+nombreAmigo.slice(1);
        if (listaAmigoSecreto === '') {
            alert('Por favor, inserte un nombre.');  
            return;  
        } 
        if (listaAmgigos.includes(listaAmigoSecreto)){
            alert(`El nombre ${listaAmigoSecreto} ya se encuentra incluído en la lista.`);
            return;
        } 
    listaAmgigos.push(listaAmigoSecreto); 
    actualizarLista();
    console.log(listaAmgigos);   
    limpiarCaja();
}

function limpiarCaja (){
    document.getElementById("amigo").value = "";
}

function actualizarLista(){
    const listaAmigoSorteado = document.getElementById("listaAmigos");
    listaAmigoSorteado.innerHTML = "";
    for(let k = 0; k<listaAmgigos.length;k++){
        const li = document.createElement("li");
        li.textContent = listaAmgigos[k];
        listaAmigoSorteado.appendChild(li);
    }
}

function sortearAmigo(){
    if(listaAmgigos.length===0){
        alert("No se encuentran amigos agregados.");
    return;
    }
const amigoAleatorio = listaAmgigos[Math.floor(Math.random()*listaAmgigos.length)];

const resultado = document.getElementById("resultado");
resultado.innerHTML = `El nombre de tu amigo secreto es ${amigoAleatorio}`;
}

agregarAmigo();

