// Botón aplicar → volver a inicio
document.getElementById("btnAplicar").addEventListener("click", () => {
    const seleccion = document.querySelector("input[name='precio']:checked");

    if (!seleccion) {
        alert("Selecciona un rango de precio.");
        return;
    }

    // Guardar filtro si quieres usarlo más adelante
    localStorage.setItem("filtroPrecio", seleccion.value);

    // Volver a inicio
    window.location.href = "../home/home.html";
});

// Botón atrás
document.getElementById("btnBack").addEventListener("click", () => {
    window.history.back();
});
