document.getElementById("btnCrearCuenta").addEventListener("click", () => {
    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const pass1 = document.getElementById("password").value.trim();
    const pass2 = document.getElementById("password2").value.trim();

    if (!nombre || !apellido || !pass1 || !pass2) {
        alert("Rellena todos los campos.");
        return;
    }

    if (pass1 !== pass2) {
        alert("Las contraseñas no coinciden.");
        return;
    }

    localStorage.setItem("rol", "usuario");
    localStorage.setItem("nombreUsuario", nombre + " " + apellido);

    window.location.href = "../home/home.html";
});
