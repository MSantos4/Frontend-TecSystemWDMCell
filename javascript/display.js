
function trocarTela(nomeTela) {
    const menuLateral = document.querySelector('.menu-lateral');

    document.querySelectorAll(".tela").forEach(tela => {
        tela.style.display = "none";
    });
    document.querySelector(".tela-" + nomeTela).style.display = "flex";

    if (menuLateral) {
        if (nomeTela !== "login") {
            menuLateral.style.display = "flex";
        } else {
            menuLateral.style.display = "none";
        }
    }
}