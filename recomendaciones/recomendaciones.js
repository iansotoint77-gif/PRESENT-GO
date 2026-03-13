// Botón volver
document.getElementById("btnBack").addEventListener("click", () => {
    window.history.back();
});

// BOTÓN INICIO
document.getElementById("btnInicio").addEventListener("click", () => {
    window.location.href = "../home/home.html";
});

// EJEMPLO DE RECOMENDACIONES
const lista = document.getElementById("listaRecomendaciones");

const recomendaciones = [
    { nombre: "Sudadera Cold Culture", precio: "75€" },
    { nombre: "Sudadera Scuffers", precio: "79€" },
    { nombre: "Sudadera Nude Project", precio: "85€" }
];

recomendaciones.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("reco");

    div.innerHTML = `
        <span>${item.nombre}</span>
        <span class="precio">${item.precio}</span>
    `;

    lista.appendChild(div);
});
