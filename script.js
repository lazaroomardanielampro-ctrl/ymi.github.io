Swal.fire({
    title:'Omar dice' ,
    text: 'Hola bb',
    icon: 'info',
    ConfirmButtonText:'Ok' 
}) ;
const btnSi = document.getElementById("btn-si");
const btnNo = document.getElementById("btn-no");
const contenedor = document.querySelector(".botones");

let tamañoSi = 20;

// ✅ CLICK EN "NO"
btnNo.addEventListener("click", () => {

    // Agrandar botón SÍ
    tamañoSi += 5;
    btnSi.style.fontSize = tamañoSi + "px";
    btnSi.style.padding = "20px 40px";

    // Zona segura alrededor del SÍ
    const margenSeguro = 140;

    const siRect = btnSi.getBoundingClientRect();
    const contRect = contenedor.getBoundingClientRect();

    const siX = siRect.left - contRect.left;
    const siY = siRect.top - contRect.top;
    const siRight = siX + btnSi.offsetWidth;
    const siBottom = siY + btnSi.offsetHeight;

    let nuevaX, nuevaY;
    let valido = false;

    while (!valido) {
        const maxX = contenedor.clientWidth - btnNo.clientWidth - 20;
        const maxY = contenedor.clientHeight - btnNo.clientHeight - 20;

        nuevaX = Math.random() * maxX + 10;
        nuevaY = Math.random() * maxY + 10;

        const overlapX =
            nuevaX > siX - margenSeguro && nuevaX < siRight + margenSeguro;
        const overlapY =
            nuevaY > siY - margenSeguro && nuevaY < siBottom + margenSeguro;

        if (!(overlapX && overlapY)) {
            valido = true;
        }
    }

    btnNo.style.left = nuevaX + "px";
    btnNo.style.top = nuevaY + "px";
});

// ✅ CLICK EN "SÍ"
btnSi.addEventListener("click", () => {
    document.querySelector(".titulo").textContent =
        "Te odio  ";

    // Fondo a pantalla completa
    document.body.style.background =
        `url("gato2.jpg") center/cover no-repeat fixed`;

    // Mostrar capa rosita desvanecida
    document.querySelector(".fondo-desenfoque").style.display = "block";

    // Pétalos 5 segundos
    lluviaDePetalos();

    // Ocultar botones
    btnSi.style.display = "none";
    btnNo.style.display = "none";
});


// ✅ Crear un pétalo
function crearPetalo() {
    const petalo = document.createElement("div");
    petalo.classList.add("petalito");

    // posición aleatoria horizontal
    petalo.style.left = Math.random() * window.innerWidth + "px";

    // tamaño aleatorio
    const tamaño = 30 + Math.random() * 40;
    petalo.style.width = tamaño + "px";
    petalo.style.height = tamaño + "px";

    // rotación random
    petalo.style.transform = `rotate(${Math.random() * 360}deg)`;

    // agregar pétalo
    document.querySelector(".petalos").appendChild(petalo);

    // eliminar después de terminar
    setTimeout(() => {
        petalo.remove();
    }, 4000);
}

// ✅ Empezar la lluvia de pétalos por 5 segundos
function lluviaDePetalos() {
    const intervalo = setInterval(crearPetalo, 100); // cada 100 ms

    setTimeout(() => {
        clearInterval(intervalo);
    }, 5000);
}
