// ==========================
// BOTÓN INICIAL
// ==========================

const startBtn = document.getElementById("startBtn");

startBtn.addEventListener("click", () => {

    document.querySelector(".mensaje").scrollIntoView({
        behavior: "smooth"
    });

});

// ==========================
// ANIMACIÓN REVEAL
// ==========================

const reveals = document.querySelectorAll(".reveal");

function mostrarElementos() {

    const ventana = window.innerHeight;

    reveals.forEach(elemento => {

        const posicion = elemento.getBoundingClientRect().top;

        if (posicion < ventana - 120) {

            elemento.classList.add("active");

        }

    });

}

window.addEventListener("scroll", mostrarElementos);

mostrarElementos();

// ==========================
// CARTA INTERACTIVA
// ==========================

const abrirCarta = document.getElementById("abrirCarta");
const carta = document.querySelector(".contenido-carta");

abrirCarta.addEventListener("click", () => {

    carta.classList.toggle("abierta");
    abrirCarta.classList.toggle("abierto");

});

// ==========================
// MODAL DE IMÁGENES
// ==========================

const modal = document.getElementById("modal");
const modalImg = document.getElementById("modalImg");
const cerrar = document.getElementById("cerrar");

const imagenes = document.querySelectorAll("img");

imagenes.forEach(img => {

    if (
        img.classList.contains("hero-img") ||
        img.id === "modalImg"
    ) return;

    img.addEventListener("click", () => {

        modal.style.display = "flex";

        modalImg.src = img.src;

    });

});

cerrar.addEventListener("click", () => {

    modal.style.display = "none";

});

modal.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.style.display = "none";

    }

});

// ==========================
// CORAZONES FLOTANTES
// ==========================

function crearCorazon() {

    const corazon = document.createElement("div");

    corazon.classList.add("corazon");

    corazon.innerHTML = "❤";

    corazon.style.left =
        Math.random() * window.innerWidth + "px";

    corazon.style.bottom = "-20px";

    corazon.style.fontSize =
        Math.random() * 15 + 12 + "px";

    corazon.style.animationDuration =
        Math.random() * 6 + 8 + "s";

    document.body.appendChild(corazon);

    setTimeout(() => {

        corazon.remove();

    }, 14000);

}

setInterval(crearCorazon, 2500);

// ==========================
// EFECTO SUAVE EN HERO
// ==========================

window.addEventListener("scroll", () => {

    const heroImg = document.querySelector(".hero-img");

    const scroll = window.pageYOffset;

    heroImg.style.transform =
        `scale(1.08) translateY(${scroll * 0.15}px)`;

});