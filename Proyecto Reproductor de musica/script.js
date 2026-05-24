let flecha = document.querySelector(".flecha_lista");
let signo = false;
flecha.onclick = function () {
    flecha.innerHTML = "<h1><</h1>";
    if ( signo === true) {
        flecha.addEventListener
        flecha.innerHTML = "<h1>></h1>";
        signo = false;
        return;
    }
    signo = true;
}