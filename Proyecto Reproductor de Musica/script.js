//bloque1
let flecha = document.querySelector(".flecha_lista");
let signo = false;
let lista = document.querySelector(".bloque2");
let IMG = document.querySelector(".portada");
let info = document.querySelector(".song-info");

//musicas
const canciones = ["Musicas/ASAD.mp3"];
const reproductor = new Audio();

//botones
const play = document.querySelector(".btn-play");
const sgnt = document.querySelector(".btn-next");
const ntrr = document.querySelector(".btn-prev");

//funcion botones
play.onclick = function() {
    if (reproductor.paused) {
        reproductor.play();
    } else {
        reproductor.pause();
    }
}

//bloque2
flecha.onclick = function () {
    flecha.innerHTML = "<h1><</h1>";
    lista.classList.remove("none")
    if (signo === true) {
        flecha.innerHTML = "<h1>></h1>";
        lista.classList.add("none")
        signo = false;
        return signo;
    }
    signo = true;
}

//cambio de musica
const M1 = document.querySelector(".cancion1")
M1.onclick = function () {
    IMG.innerHTML = '<img src="Minis/imgASAD.jfif" alt="Portada del disco" class="album-art">';
    info.innerHTML = '<span class="song-title">I SEE A DREEAMURR</span> <p class="artist-name">CG5</p>';
    actual = 0;
    reproductor.src = canciones[actual]; 
    reproductor.play();
    canciones[actual].play();
}
