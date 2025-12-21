// Verificar se o usuário está logado

function verificarLogin() {
    if (localStorage.getItem("id")) {
        AfterLogin();
        trocarTela('inicio');
    } else {
        trocarTela('login');
    }
}

document.addEventListener("DOMContentLoaded", function () {
    // Executar funções de dados
    listarUltimaVenda();
    listarEstoque();
    listarProdutos();
    listarClientes();
    listarVendas();

    const nivelPermissao = localStorage.getItem("nivel");

    if (nivelPermissao === "Gerente") {
        listarFuncionarios();
    }

    // Verificar login por último
    verificarLogin();
});


function login(event) {
    event.preventDefault();

    var usuario = document.getElementById("loginform-usuario").value;
    var senha = document.getElementById("loginform-senha").value;

    const usuarioNomeSpan = document.getElementById("usuario-nome");
    const usuarioNivelPermissaoStrong = document.getElementById("usuario-nivel-permissao")

    const URL_API = "http://localhost:8080/login";

    fetch(URL_API, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            usuario: usuario,
            senha: senha
        }),
        credentials: 'include'
    })
        .then(response => response.json())
        .then(data => {
            if (data && data.status === "Sucesso") {
                trocarTela('inicio');

                localStorage.setItem("id", data.data.id);
                localStorage.setItem("nome", data.data.nome);
                localStorage.setItem("nivel", data.data.nivel_permissao);

                usuarioNomeSpan.textContent = data.data.nome;
                usuarioNivelPermissaoStrong.textContent = data.data.nivel_permissao;

                AfterLogin();
            } else {
                alert(data.mensagem)
            }
        })
}

function logout() {
    const URL_API = "http://localhost:8080/logout";

    fetch(URL_API, {
        method: "POST",
    }).then(response => {
        if (response.ok) {
            trocarTela('login');
            var usuario = document.getElementById("loginform-usuario").value = "";
            var senha = document.getElementById("loginform-senha").value = "";

            localStorage.removeItem("id");
            localStorage.removeItem("nome");
            localStorage.removeItem("nivel");
        }
    });
}

function loginTeste(event) {
    event.preventDefault();
    trocarTela('inicio');
    limparFormularioLogin();
}

function limparFormularioLogin() {
    var usuario = document.getElementById("loginform-usuario").value = "";
    var senha = document.getElementById("loginform-senha").value = "";
}

function verificarNivelPermissao() {
    const nivelPermissao = localStorage.getItem("nivel");
    const btnAdmin = document.getElementById("button-administrador");
    const usuarioNomeSpan = document.getElementById("usuario-nome");
    const usuarioNivelStrong = document.getElementById("usuario-nivel-permissao");

    if (usuarioNomeSpan) usuarioNomeSpan.textContent = localStorage.getItem("nome");
    if (usuarioNivelStrong) usuarioNivelStrong.textContent = nivelPermissao;

    if (btnAdmin) {
        if (nivelPermissao === "Gerente") {
            btnAdmin.style.display = "flex";
        } else {
            btnAdmin.style.display = "none";
        }
    }
}

function AfterLogin() {
    limparFormularioLogin();
    verificarNivelPermissao();
}