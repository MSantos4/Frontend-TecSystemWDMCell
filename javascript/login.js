function login() {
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
        })
    })
        .then(data => {
            if (data.token) {
                // sucesso login, logica de troca de página deixando login hidden e tirando hidden da div inicio 
                trocarTela('inicio');
            } else {
                // falha do login
            }
        })
        .catch(error => {
            // alerta erro requisição
        }
        )
}

function logout() {
    trocarTela('login');
}

function loginTeste() {
    var usuario = document.getElementById("loginform-usuario").value;
    var senha = document.getElementById("loginform-senha").value;

    if (usuario === "admin" && senha === "admin") {
        trocarTela('inicio');
    } else {
        alert("Usuário ou senha inválidos!");
    }
}