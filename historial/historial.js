// Productos del historial (ejemplo)
const historial = [
    { nombre: "Pantalón Cargo", precio: "25€"},
    { nombre: "Camiseta Básica", precio: "9.99€" },
    { nombre: "Zapatilla Nike", precio: "120€" }
];

// Mostrar historial
const lista = document.getElementById("listaHistorial");

historial.forEach(p => {
    lista.innerHTML += `
        <div class="producto">
            <span>${p.nombre}</span>
            <span>${p.precio}</span>
        </div>
    `;
});

// Botón inicio (abajo)
document.getElementById("btnInicio").addEventListener("click", () => {
    window.location.href = "../home/home.html";
});

// Botón atrás (flecha)
document.getElementById("btnBack").addEventListener("click", () => {
    window.history.back();
});

// Botón home (icono arriba derecha)
document.getElementById("btnHome").addEventListener("click", () => {
    window.location.href = "../home/home.html";
});
