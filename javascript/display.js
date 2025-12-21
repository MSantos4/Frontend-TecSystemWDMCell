function trocarTela(nomeTela) {
    const menuLateral = document.querySelector('.menu-lateral');
    const headerMenu = document.querySelector('.header-menu');

    document.querySelectorAll(".tela").forEach(tela => {
        tela.style.display = "none";
    });

    document.querySelector(".tela-" + nomeTela).style.display = "flex";

    if (nomeTela !== "login") {
        if (menuLateral) menuLateral.style.display = "flex";
        if (headerMenu) headerMenu.style.display = "flex";
    } else {
        if (menuLateral) menuLateral.style.display = "none";
        if (headerMenu) headerMenu.style.display = "none";
    }

    if (window.innerWidth <= 768) {
        menuLateral.classList.remove('active');
    } 
}

document.querySelector('.open-menu-button').addEventListener('click', () => {
    document.querySelector('.menu-lateral').classList.add('active');
});

document.querySelector('.close-menu-button').addEventListener('click', () => {
    document.querySelector('.menu-lateral').classList.remove('active');
});
