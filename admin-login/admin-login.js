document.getElementById("btnAdminLogin").addEventListener("click", () => {

    const usuario = document.getElementById("adminUser").value.trim();
    const password = document.getElementById("adminPass").value.trim();

    if (usuario === "" || password === "") {
        alert("Debes completar usuario y contraseña.");
        return;
    }

    localStorage.setItem("rol", "admin");
    localStorage.setItem("nombreUsuario", usuario);

    window.location.href = "../home/home.html";

});
