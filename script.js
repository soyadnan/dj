
let cancionActual = null;

function reproducir(ruta) {

    // Parar la canción anterior
    if (cancionActual !== null) {
        cancionActual.pause();
        cancionActual.currentTime = 0;
    }

    // Crear y reproducir la nueva canción
    cancionActual = new Audio(ruta);
    cancionActual.play();
}


// BOTÓN 1
document.getElementById("b").addEventListener("click", function() {
    reproducir("./1cancion.mp3");
});


// BOTÓN 2
document.getElementById("c").addEventListener("click", function() {
    reproducir("./2cancion.mp3");
});


// BOTÓN 3
document.getElementById("y").addEventListener("click", function() {
    reproducir("./3cancion.mp3");
});


// TECLADO
document.addEventListener("keydown", function(e) {

    if (e.key == "1") {
        reproducir("./1audio.mp3");
    }

    if (e.key == "2") {
        reproducir("./2cancion.mp3");
    }

    if (e.key == "3") {
        reproducir("./3cancion.mp3");
    }

});
