const URL_API_FUNCIONARIOS = "http://localhost:8080/funcionarios";


async function salvarFuncionario() {
    const funcionario = {
        nome: document.getElementById("nomeADM-cadastrar-form").value,
        cpf: document.getElementById("cpfADM-cadastrar-form").value,
        usuario: document.getElementById("usuarioADM-cadastrar-form").value,
        senha: document.getElementById("senhaADM-cadastrar-form").value,
        matricula: document.getElementById("matriculaADM-cadastrar-form").value,
        nivel_permissao: document.getElementById("nivelPermissaoAdm-cadastrar-form").value
    };

    try {
        const response = await fetch(URL_API_FUNCIONARIOS, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(funcionario)
        });

        if (!response.ok) {
            const erroData = await response.json();
            throw new Error(erroData.mensagem || "Erro ao salvar funcionário");
        }

        const data = await response.json();
        alert(data.mensagem);

        fecharModalCadastrarFuncionario()
        listarFuncionarios();

    } catch (error) {
        alert("Erro ao salvar: " + error.message);
    }
}

function editarDadosFuncionario() {
    const modal = document.querySelector('.modal-editar-adm');
    const id = modal.getAttribute('data-adm-id');

    const funcionario = {
        nome: document.getElementById("nomeADM-editar-form").value,
        cpf: document.getElementById("cpfADM-editar-form").value,
        usuario: document.getElementById("usuarioADM-editar-form").value,
        senha: document.getElementById("senhaADM-editar-form").value,
        matricula: document.getElementById("matriculaADM-editar-form").value,
        nivel_permissao: document.getElementById("nivelPermissaoAdm-editar-form").value
    };

    fetch(`${URL_API_FUNCIONARIOS}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(funcionario)
    })
        .then(response => response.json())

        .then(data => {
            if (data && data.status === "Sucesso") {
                alert(data.mensagem)
            }
        })
}

// Função para exibir todos os funcionários sendo colocado na tabela usando o map
function listarFuncionarios() {
    const tabelaFuncionarios = document.querySelector(".tabela-funcionarios tbody");
    tabelaFuncionarios.innerHTML = "";

    fetch(URL_API_FUNCIONARIOS, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            if (data && data.status === "Sucesso") {
                data.data.forEach(funcionario => {
                    const tr = document.createElement("tr");
                    tr.innerHTML = `
                    <td>${funcionario.id}</td>
                    <td>${funcionario.nome}</td>
                    <td>${funcionario.matricula}</td>
                    <td>${funcionario.cpf}</td>
                    <td>${funcionario.usuario}</td>
                    <td>${funcionario.nivel_permissao}</td>
                    <td>
                        <button class="editar-button" onclick="abrirModalEditarFuncionario(${funcionario.id})"><img src="assets/icons/edit-icon.svg" alt="editar"></button>
                    </td>
                `;
                    tabelaFuncionarios.appendChild(tr);
                });
            }
        })
        .catch(error => {
            console.error("Erro na requisição:", error);
        });
}

async function exibirFuncionarioPorId(id) {
    try {
        const response = await fetch(`${URL_API_FUNCIONARIOS}/${id}`);
        const data = await response.json();

        if (data && data.status === "Sucesso") {
            return data.data;
        }
        alert(data.mensagem);
        return null;
    } catch (error) {
    }
}