document.getElementById("btnCrearAdmin").addEventListener("click", () => {
    const nombre = document.getElementById("nombreAdmin").value.trim();
    const apellido = document.getElementById("apellidoAdmin").value.trim();
    const clave1 = document.getElementById("claveAdmin").value.trim();
    const clave2 = document.getElementById("claveAdmin2").value.trim();

    if (!nombre || !apellido || !clave1 || !clave2) {
        alert("Rellena todos los campos.");
        return;
    }

    if (clave1 !== clave2) {
        alert("Las claves no coinciden.");
        return;
    }

    localStorage.setItem("rol", "admin");
    localStorage.setItem("nombreUsuario", nombre + " " + apellido);

    window.location.href = "../home/home.html";
});
