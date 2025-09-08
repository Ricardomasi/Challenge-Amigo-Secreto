// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.
//Prueba 

// Lista donde guardaremos los nombres ingresados
let listaAmigos = [];

// Agregar nombre en la lista de la pantalla
function agregarAmigo() {
    let inputElem = document.getElementById("amigo");
    let nombre = inputElem.value.trim();

    if (nombre === "") {
        alert("Por favor, escribe un nombre válido.");
        return;
    } 
    for (let i = 0; i < nombre.length; i++) {
        let caracter = nombre[i];
        if (!(caracter >= "A" && caracter <= "Z") && 
        !(caracter >= "a" && caracter <= "z") && 
        caracter !== " ") {
            alert("El nombre solo puede tener letras y espacios.");
            return;
       }
    }
    for (let i = 0; i < listaAmigos.length; i++) {
        if (listaAmigos[i].toLowerCase() === nombre.toLowerCase()) {
            alert("El nombre ya está en la lista. Escribe un nombre diferente.");
            return;
        }
    }
    listaAmigos.push(nombre);
    mostrarLista();

    inputElem.value = "";
    inputElem.focus();
}

//Mostrar los nombres en la pantalla 
function mostrarLista() {
    let listaHtml = document.getElementById("listaAmigos");
    listaHtml.innerHTML = "";

    for (let i = 0; i < listaAmigos.length; i++) {
        let li = document.createElement("li");
        li.textContent = listaAmigos[i];
        listaHtml.appendChild(li);
    }
}

//Elegir aleatoriamente un nombre de la lista
function sortearAmigo() {
    let resultado =  document.getElementById("resultado");
    resultado.innerHTML = "";

    if (listaAmigos.length === 0) {
        alert("Agrega al menos un nombre para iniciar");
        return;
    }

    let indiceAleatorio = Math.floor(Math.random() * listaAmigos.length);
    let amigoSecreto = listaAmigos[indiceAleatorio];

    let li = document.createElement("li");
    li.textContent = "Tu amigo secreto es: " + amigoSecreto;
    resultado.appendChild(li);

    listaAmigos = [];
    document.getElementById("listaAmigos").innerHTML = "";

}