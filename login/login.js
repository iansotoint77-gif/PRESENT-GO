document.getElementById("btnLogin").addEventListener("click", (e) => {
    e.preventDefault(); // evita que recargue la página

    const usuario = document.getElementById("usuario").value.trim();
    const password = document.getElementById("password").value.trim();

    if (usuario === "" || password === "") {
        alert("Debes completar usuario y contraseña.");
        return;
    }

    // Guardar datos del usuario
    localStorage.setItem("rol", "user");
    localStorage.setItem("nombreUsuario", usuario);

    window.location.href = "../home/home.html";
});
