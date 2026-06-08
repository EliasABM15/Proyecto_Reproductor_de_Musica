//bloque1
let flecha = document.querySelector(".flecha_lista");
let signo = false;
let lista = document.querySelector(".bloque2");
let IMG = document.querySelector(".portada");
let info = document.querySelector(".song-info");
let barraProgreso = document.querySelector(".progress-bar");

//musicas
const canciones = [
    {
        ruta: "Musicas/ASAD.mp3",
        titulo: "I SEE A DREEAMURR",
        artista: "CG5",
        portada: "Minis/imgASAD.jfif"
    },
    {
        ruta: "Musicas/SM64.mp3",
        titulo: "Super Mario 64 RAP",
        artista: "MissaSinfonia",
        portada: "Minis/SM64.jpg"
    },
    {
        ruta: "Musicas/SMB3.mp3",
        titulo: "Super Mario Bros 3 RAP",
        artista: "MissaSinfonia",
        portada: "Minis/SMB3.jpg"
    },
    {
        ruta: "Musicas/KRB.mp3",
        titulo: "Kirby RAP",
        artista: "MissaSinfonia",
        portada: "Minis/KRB.jpg"
    },
    {
        ruta: "Musicas/FNAF1.mp3",
        titulo: "FNAF 1",
        artista: "The Living Tombstone",
        portada: "Minis/FNAF.jpg"
    }
];

let actual = null;
const reproductor = new Audio();

//botones
const play = document.querySelector(".btn-play");
const sgnt = document.querySelector(".btn-next");
const ntrr = document.querySelector(".btn-prev");

play.onclick = function () {
    if (actual === null) {
        cargarCancion(0);
    }

    if (reproductor.paused) {
        reproductor.play();
        play.textContent = "⏸";
    } else {
        reproductor.pause();
        play.textContent = "▶";
    }
}

sgnt.onclick = function () {
    if (actual === null) {
        cargarCancion(0);
        return
    }
    actual = actual + 1;
    if (actual >= canciones.length) {
        actual = 0;
    }
    cargarCancion(actual);
    reproductor.play();
    play.textContent = "⏸";
}

ntrr.onclick = function () {
    if (actual === null) {
        cargarCancion(canciones.length - 1);
        return
    }
    actual = actual - 1;
    if (actual < 0) {
        actual = canciones.length - 1;
    }
    cargarCancion(actual);
    reproductor.play();
    play.textContent = "⏸";
}

//reproducir las canciones
function cargarCancion(indice) {
    actual = indice;
    reproductor.src = canciones[actual].ruta;
    IMG.innerHTML = `<img src="${canciones[actual].portada}" alt="Portada del disco" class="album-art">`;
    info.innerHTML = `<span class="song-title">${canciones[actual].titulo}</span> <p class="artist-name">${canciones[actual].artista}</p>`;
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

//canciones especificas
const M1 = document.querySelector(".cancion1")
M1.onclick = function () {
    cargarCancion(0);
    reproductor.play();
    play.textContent = "⏸";
}

const M2 = document.querySelector(".cancion2")
M2.onclick = function () {
    cargarCancion(1);
    reproductor.play();
    play.textContent = "⏸";
}

const M3 = document.querySelector(".cancion3")
M3.onclick = function () {
    cargarCancion(2);
    reproductor.play();
    play.textContent = "⏸";
}

const M4 = document.querySelector(".cancion4")
M4.onclick = function () {
    cargarCancion(3);
    reproductor.play();
    play.textContent = "⏸";
}

const M5 = document.querySelector(".cancion5")
M5.onclick = function () {
    cargarCancion(4);
    reproductor.play();
    play.textContent = "⏸";
}

//barra de progreso
reproductor.ontimeupdate = function () {
    if (reproductor.duration) {
        let porcentaje = (reproductor.currentTime / reproductor.duration) * 100;
        barraProgreso.value = porcentaje;
    }
}

barraProgreso.oninput = function () {
    if (reproductor.duration) {
        let nuevoTiempo = (barraProgreso.value / 100) * reproductor.duration;
        reproductor.currentTime = nuevoTiempo;
    }
}

//reproduccion automatica
reproductor.onended = function () {
    actual = actual + 1;
    if (actual >= canciones.length) {
        actual = 0;
    }
    cargarCancion(actual);
    reproductor.play();
    play.textContent = "⏸";
}