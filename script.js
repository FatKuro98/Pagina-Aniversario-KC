/* =========================================
   FECHA DE INICIO DE NUESTRA RELACIÓN
========================================= */

const fechaInicio = new Date("2025-09-09T14:00:00");


/* =========================================
   CONTADOR
========================================= */

function actualizarContador() {

    const ahora = new Date();

    // Diferencia entre ahora y el inicio
    const diferencia = ahora - fechaInicio;


    // Convertimos la diferencia a diferentes unidades

    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );


    const horas = Math.floor(
        (diferencia / (1000 * 60 * 60)) % 24
    );


    const minutos = Math.floor(
        (diferencia / (1000 * 60)) % 60
    );


    const segundos = Math.floor(
        (diferencia / 1000) % 60
    );


    // Mostramos los valores en HTML

    document.getElementById("dias").textContent = dias;

    document.getElementById("horas").textContent =
        String(horas).padStart(2, "0");

    document.getElementById("minutos").textContent =
        String(minutos).padStart(2, "0");

    document.getElementById("segundos").textContent =
        String(segundos).padStart(2, "0");
}


/* =========================================
   INICIAR CONTADOR
========================================= */

// Primera actualización inmediata

actualizarContador();


// Después actualizamos cada segundo

setInterval(actualizarContador, 1000);


/* =========================================
   BOTÓN "COMENZAR NUESTRA HISTORIA"
========================================= */

const botonComenzar = document.getElementById("comenzar");

if (botonComenzar) {

    botonComenzar.addEventListener("click", () => {

        const siguienteSeccion =
            document.getElementById("historia");

        if (siguienteSeccion) {

            siguienteSeccion.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

}
/* =========================================
   ANIMACIONES AL HACER SCROLL
========================================= */

const elementosAnimados = document.querySelectorAll(
    ".poema, .momento"
);

const observador = new IntersectionObserver(
    (elementos) => {

        elementos.forEach((elemento) => {

            if (elemento.isIntersecting) {

                elemento.target.classList.add("visible");

                observador.unobserve(elemento.target);

            }

        });

    },
    {
        threshold: 0.15
    }
);


elementosAnimados.forEach((elemento) => {

    observador.observe(elemento);

});
