let usuarios = [
    "usuario 1",
    "usuario 2",
    "usuario 3",
    "usuario 4"
];

const lista = document.getElementById("listaUsuarios");

function cargarUsuarios() {
    lista.innerHTML = "";
    usuarios.forEach((u, index) => {
        lista.innerHTML += `
            <div class="usuario">
                <input type="checkbox" class="checkUsuario" data-index="${index}">
                <label>${u}</label>
            </div>
        `;
    });
}

cargarUsuarios();

document.getElementById("btnBorrar").addEventListener("click", () => {
    const checks = document.querySelectorAll(".checkUsuario:checked");

    if (checks.length === 0) {
        alert("Selecciona al menos un usuario.");
        return;
    }

    const indices = [...checks].map(c => parseInt(c.dataset.index));
    usuarios = usuarios.filter((_, i) => !indices.includes(i));

    window.location.href = "admin.html";
});

document.getElementById("btnBack").addEventListener("click", () => {
    window.location.href = "admin.html";
});
