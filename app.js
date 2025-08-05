let numeroSecreto = 0;
let intentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;
let numeroMaximoDeJuegos = 0;

function asignarTextoElemento(elemento, texto){
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento(){
    let numeroDeUsuario = parseInt(document.getElementById("valorUsuario").value);
    
    console.log(`Llevas ${intentos} ${(intentos === 1) ? "intento" : "intentos"}`);
    
    if(numeroDeUsuario === numeroSecreto){   //El triple igual verifica que tengan el mismo valor y el mismo tipo de dato.
        asignarTextoElemento("p", `Acertaste el número secreto en ${intentos} ${intentos === 1 ? "intento" : "intentos"}`);
        document.getElementById("reiniciar").removeAttribute("disabled");
        numeroMaximoDeJuegos ++;
        limiteJuegos();
        } else{ 
        //EL usuario no acertó.
        if(numeroDeUsuario > numeroSecreto){
            asignarTextoElemento("p", "El número secreto es menor");
        } else{
            asignarTextoElemento("p", "El número secreto es mayor");
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja(){
    document.querySelector("#valorUsuario").value = "";
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //Sí ya sorteamos todos los números
    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento("P", "Ya se sortearon todos los números posibles");
    } else{
        //Sí el número generado esta incluido en la lista.
        if(listaNumerosSorteados.includes(numeroGenerado)){
            return generarNumeroSecreto();
        } else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}
function limiteJuegos(){
    
    if(numeroMaximoDeJuegos == 5){
        asignarTextoElemento("p", `It is over cuh, alcanzaste el limite de ${numeroMaximoDeJuegos} juegos`);
        document.getElementById("reiniciar").setAttribute("disabled", true   );

    }
}

function condicionesIniciales(){
    asignarTextoElemento("h1", "Juego del número secreto");
    asignarTextoElemento("p", `Ingresa un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego(){
    //Limpiar la caja.
    limpiarCaja();
    //Indicar mensaje de inicio.
    //Generar el número aleatorio.
    //Reiniciar el contador de intentos.
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego.
    document.querySelector("#reiniciar").setAttribute("disabled", true);
    
}

condicionesIniciales();
