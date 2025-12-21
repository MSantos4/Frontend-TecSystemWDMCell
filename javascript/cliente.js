// Funções para manipulação dos produtos

const URL_API_CLIENTES = "http://localhost:8080/clientes";

// Função para cadastrar um novo cliente
async function salvarCliente() {
    const cliente = {
        nome: document.getElementById("nomeCliente-form-cadastrar").value,
        cpf: document.getElementById("cpfCliente-form-cadastrar").value,
        telefone: document.getElementById("telefoneCliente-form-cadastrar").value,
        email: document.getElementById("emailCliente-form-cadastrar").value
    };

    try {
        const response = await fetch(URL_API_CLIENTES, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(cliente)
        });

        if (!response.ok) {
            const erroData = await response.json();
            throw new Error(erroData.mensagem || "Erro ao salvar cliente");
        }

        const data = await response.json();


        alert("Cliente cadastrado com sucesso!");

        limparFormularioCadastroCliente();
        fecharModalCadastro();

        if (typeof listarClientes === "function") listarClientes();

    } catch (error) {
        alert("Erro ao salvar: " + error.message);
    }
}


// Função para atualizar os dados do cliente a partir do ID
function atualizarDadosCliente() {
    const modal = document.getElementById('modal-editar-cliente');
    const id = modal.getAttribute('data-cliente-id');

    let nomeCliente = document.getElementById("nomeCliente-form-editar").value;
    let cpfCliente = document.getElementById("cpfCliente-form-editar").value;
    let telefoneCliente = document.getElementById("telefoneCliente-form-editar").value;
    let emailCliente = document.getElementById("emailCliente-form-editar").value;

    fetch(`${URL_API_CLIENTES}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(
            {
                nome: nomeCliente,
                cpf: cpfCliente,
                telefone: telefoneCliente,
                email: emailCliente
            }
        )
    })
        .then(response => response.json())

        .then(data => {
            if (data && data.status === "Sucesso") {
                alert(data.mensagem)
            }
        })
}


// Função para exibir todos os clientes sendo colocado na tabela usando o map
function listarClientes() {
    const tabelaClientes = document.querySelector(".tabela-clientes tbody");
    tabelaClientes.innerHTML = "";

    fetch(URL_API_CLIENTES, {
        method: "GET",
        headers: {
            "Content-Type": "application/json"
        }
    })
        .then(response => response.json())
        .then(data => {
            if (data && data.status === "Sucesso") {
                data.data.forEach(cliente => {
                    const tr = document.createElement("tr");
                    tr.innerHTML = `
                    <td>${cliente.id}</td>
                    <td>${cliente.nome}</td>
                    <td>${cliente.cpf}</td>
                    <td>${cliente.telefone}</td>
                    <td>${cliente.email}</td>
                    <td>
                        <button class="editar-button" onclick="abrirModalEditarCliente(${cliente.id})"><img src="assets/icons/edit-icon.svg" alt="editar"></button>
                    </td>
                `;
                    tabelaClientes.appendChild(tr);
                });
            }
        })
        .catch(error => {
            console.error("Erro na requisição:", error);
        });
}

// Função para retornar os dados de um cliente especifico pelo ID
async function exibirClientePorId(id) {
    try {
        const response = await fetch(`${URL_API_CLIENTES}/${id}`);
        const data = await response.json();

        if (data && data.status === "Sucesso") {
            return data.data;
        }
        alert(data.mensagem);
        return null;
    } catch (error) {
        console.error("Erro ao buscar cliente:", error);
    }
}


// Função para deletar um cliente pelo ID
async function deletarPorId(id) {
    try {
        const response = await fetch(`${URL_API_CLIENTES}/${id}`, {
            method: "DELETE"
        });

        const data = await response.json();

        if (data && data.status === "Sucesso") {
            alert(data.mensagem);
            listarClientes();
        } else {
            alert(data.mensagem || "Erro ao deletar cliente.");
        }
    } catch (error) {
        console.error("Erro ao deletar cliente:", error);
    }
}

function limparFormularioCadastroCliente() {
    document.getElementById("nomeCliente").value = "";
    document.getElementById("cpfCliente").value = "";
    document.getElementById("telefoneCliente").value = "";
    document.getElementById("emailCliente").value = "";
}