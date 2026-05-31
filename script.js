document.addEventListener("DOMContentLoaded", () => {
    console.log("Mundo Reptil cargado correctamente.");

    const botonesLeer = document.querySelectorAll(".boton-leer");

    botonesLeer.forEach(boton => {
        boton.addEventListener("click", (e) => {
            const nombreReptil = e.target.getAttribute("data-reptil");
            alert(`¡Próximamente más información detallada sobre el animal: ${nombreReptil}!`);
        });
    });
});