function abrirMenu() {
    var menu = document.getElementById("home-nav");

    if (menu.style.display == "flex") {
        menu.style.display = "";
    } else {
        menu.style.display = "flex";
    }
}