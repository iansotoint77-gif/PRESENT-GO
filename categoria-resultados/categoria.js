// Productos por categoría
const productosPorCategoria = {
    tecnologia: [
        { nombre: "Auriculares Bluetooth", precio: "29.99€"},
        { nombre: "Altavoz Portátil", precio: "39.99€" },
        { nombre: "Smartwatch Básico", precio: "49.99€" }
    ],
    moda: [
        { nombre: "Sudadera Cold Culture", precio: "29.99€"},
        { nombre: "Sudadera Isadora", precio: "34.99€" },
        { nombre: "Sudadera Blanca", precio: "24.99€"}
    ],
    viajes: [
        { nombre: "Mochila de Viaje", precio: "39.99€"},
        { nombre: "Neceser Premium", precio: "19.99€"},
        { nombre: "Candado TSA", precio: "9.99€" }
    ],
    hogar: [
        { nombre: "Lámpara LED", precio: "14.99€"},
        { nombre: "Difusor Aromas", precio: "22.99€"},
        { nombre: "Manta Suave", precio: "19.99€"}
    ]
};

// Recuperar categoría elegida
const categoria = localStorage.getItem("categoriaElegida");

// Mostrar título
document.getElementById("tituloCategoria").textContent =
    categoria ? categoria.charAt(0).toUpperCase() + categoria.slice(1) : "Categoría";

// Mostrar productos
const lista = document.getElementById("listaProductos");

if (categoria && productosPorCategoria[categoria]) {
    productosPorCategoria[categoria].forEach(p => {
        lista.innerHTML += `
            <div class="producto">
                <span>${p.nombre}</span>
                <span>${p.precio}</span>
            </div>
        `;
    });
} else {
    lista.innerHTML = "<p>No hay productos disponibles.</p>";
}

// Botón inicio
document.getElementById("btnInicio").addEventListener("click", () => {
    window.location.href = "../home/home.html";
});

// Botón atrás
document.getElementById("btnBack").addEventListener("click", () => {
    window.history.back();
});
