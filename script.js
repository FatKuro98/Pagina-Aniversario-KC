const fechaInicio = new Date(2025, 8, 9, 14);
const camposContador = ["dias", "horas", "minutos", "segundos"]
    .map(id => document.getElementById(id));

function actualizarContador() {
    const total = Math.max(0, Math.floor((Date.now() - fechaInicio) / 1000));
    const valores = [
        Math.floor(total / 86400),
        Math.floor(total / 3600) % 24,
        Math.floor(total / 60) % 60,
        total % 60
    ];

    camposContador.forEach((campo, indice) => {
        const valor = String(valores[indice]).padStart(indice === 0 ? 1 : 2, "0");
        if (campo.textContent !== valor) campo.textContent = valor;
    });
}

actualizarContador();
setInterval(actualizarContador, 1000);

if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
    const observador = new IntersectionObserver((entradas) => {
        for (const entrada of entradas) {
            if (!entrada.isIntersecting) continue;
            entrada.target.classList.add("aparecer");
            observador.unobserve(entrada.target);
        }
    }, { threshold: 0.12 });

    document.querySelectorAll("[data-animar]").forEach(elemento => observador.observe(elemento));
}

const cancion = document.getElementById("cancion");
const video = document.getElementById("video-recuerdo");
const controlMusica = document.getElementById("control-musica");
const [iconoMusica, etiquetaMusica] = controlMusica.querySelectorAll("span");

function actualizarControlMusica() {
    const reproduce = !cancion.paused && !cancion.ended;
    iconoMusica.textContent = reproduce ? "Ⅱ" : "▶";
    etiquetaMusica.textContent = reproduce ? "Pausar música" : "Reanudar música";
}

function audioNoDisponible() {
    cancion.hidden = true;
    controlMusica.hidden = true;
    document.getElementById("error-cancion").hidden = false;
}

function reproducirCancion() {
    if (cancion.hidden) return;
    controlMusica.hidden = false;
    cancion.play().catch((error) => {
        if (error.name === "NotSupportedError") audioNoDisponible();
        actualizarControlMusica();
    });
}

document.getElementById("comenzar").addEventListener("click", (evento) => {
    if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
    reproducirCancion();
});

controlMusica.addEventListener("click", () => {
    if (cancion.paused || cancion.ended) reproducirCancion();
    else cancion.pause();
});

cancion.querySelector("source").addEventListener("error", audioNoDisponible);
cancion.addEventListener("error", audioNoDisponible);
cancion.addEventListener("play", () => {
    video.pause();
    controlMusica.hidden = false;
    actualizarControlMusica();
});
cancion.addEventListener("pause", actualizarControlMusica);
cancion.addEventListener("ended", actualizarControlMusica);
video.addEventListener("play", () => cancion.pause());

const visor = document.querySelector(".visor");
const foto = visor.querySelector("img");
const titulo = document.getElementById("visor-titulo");
const cerrar = visor.querySelector(".cerrar");
let fotos = [];
let indiceFoto = 0;
let enlaceActivo;

function mostrarFoto(indice) {
    indiceFoto = (indice + fotos.length) % fotos.length;
    const enlace = fotos[indiceFoto];
    foto.alt = enlace.querySelector("img").alt;
    foto.src = enlace.href;
    titulo.textContent = enlace.dataset.titulo;
}

if (typeof visor.showModal === "function") {
    document.querySelectorAll(".galeria-cuadricula, .album-cuadricula").forEach(cuadricula => {
        const enlaces = Array.from(cuadricula.querySelectorAll("[data-foto]"));
        enlaces.forEach((enlace, indice) => {
            enlace.setAttribute("aria-haspopup", "dialog");
            enlace.addEventListener("click", (evento) => {
                if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
                evento.preventDefault();
                fotos = enlaces;
                enlaceActivo = enlace;
                mostrarFoto(indice);
                visor.showModal();
            });
        });
    });
}

cerrar.addEventListener("click", () => visor.close());
visor.querySelector(".anterior").addEventListener("click", () => mostrarFoto(indiceFoto - 1));
visor.querySelector(".siguiente").addEventListener("click", () => mostrarFoto(indiceFoto + 1));
visor.addEventListener("click", (evento) => {
    if (evento.target !== visor) return;
    const caja = visor.getBoundingClientRect();
    if (evento.clientX < caja.left || evento.clientX > caja.right ||
        evento.clientY < caja.top || evento.clientY > caja.bottom) visor.close();
});
visor.addEventListener("close", () => enlaceActivo?.focus());
visor.addEventListener("keydown", (evento) => {
    const desplazamiento = { ArrowLeft: -1, ArrowRight: 1 }[evento.key];
    if (!desplazamiento) return;
    evento.preventDefault();
    mostrarFoto(indiceFoto + desplazamiento);
});
