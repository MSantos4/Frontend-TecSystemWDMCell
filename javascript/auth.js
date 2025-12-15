function verificarLogin() {
    
}


function login(event) {
    event.preventDefault();

    var usuario = document.getElementById("loginform-usuario").value;
    var senha = document.getElementById("loginform-senha").value;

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
                alert("Olá " + data.data.nome)
            } else {
                alert(data.mensagem)
            }
        })
        .catch(error => {
            // alerta erro requisição
        }
        )
}

function logout() {
    trocarTela('login');
    var usuario = document.getElementById("loginform-usuario").value = "";
    var senha = document.getElementById("loginform-senha").value = "";
}

function loginTeste(event) {
    event.preventDefault();
    var usuario = document.getElementById("loginform-usuario").value;
    var senha = document.getElementById("loginform-senha").value;
    trocarTela('inicio');
    var usuario = document.getElementById("loginform-usuario").value = "";
    var senha = document.getElementById("loginform-senha").value = "";
}