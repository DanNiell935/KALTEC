
// Mostrar un mensaje en la consola
console.log("¡Bienvenido a KALTEC!");

// Detectar cuando el usuario hace clic en un enlace
const enlaces = document.querySelectorAll("nav a");

enlaces.forEach(enlace => {
    enlace.addEventListener("click", () => {
        console.log("Navegando a: " + enlace.textContent);
    });
});

// Mensaje de bienvenida
window.addEventListener("load", () => {
    console.log("La página de KALTEC se ha cargado correctamente.");
});

const formulario = document.getElementById("formulario-contacto");

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nombre = formulario.querySelector(
        'input[type="text"]'
    ).value;

    const correo = formulario.querySelector(
        'input[type="email"]'
    ).value;

    const mensaje = formulario.querySelector(
        "textarea"
    ).value;

    const asunto = encodeURIComponent(
        "Nuevo contacto desde KALTEC"
    );

    const cuerpo = encodeURIComponent(
        `Nombre: ${nombre}\nCorreo: ${correo}\nMensaje: ${mensaje}`
    );

    window.location.href =
        `mailto:TU_CORREO@gmail.com?subject=${asunto}&body=${cuerpo}`;
});
