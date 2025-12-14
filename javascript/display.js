function trocarTela(nomeTela) {
    document.querySelectorAll(".tela").forEach(tela => {
        tela.style.display = "none";
    });
    document.querySelector(".tela-" + nomeTela).style.display = "block";
}