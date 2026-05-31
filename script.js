document.addEventListener("DOMContentLoaded", () => {
    console.log("Mundo Reptil cargado correctamente.");

    // Seleccionamos todos los botones de lectura rápida
    const botonesLeer = document.querySelectorAll(".boton-leer");

    // Asignamos un evento a cada botón
    botonesLeer.forEach(boton => {
        boton.addEventListener("click", (e) => {
            const nombreReptil = e.target.getAttribute("data-reptil");
            alert(`¡Próximamente más información detallada sobre el ${nombreReptil}!`);
        });
    });
});