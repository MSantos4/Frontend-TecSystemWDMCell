// Funções para manipulação dos produtos

const URL_API_PRODUTOS = "http://localhost:8080/produtos";

// Função para cadastrar um novo produto
async function salvarProduto() {
    const dadosProduto = {
        marca: document.getElementById("marcaProduto-cadastrar-form").value,
        modelo: document.getElementById("modeloProduto-cadastrar-form").value,
        preco_compra: parseFloat(document.getElementById("valorCompraProduto-cadastrar-form").value),
        preco_venda: parseFloat(document.getElementById("valorVendaProduto-cadastrar-form").value),
        estoque: parseInt(document.getElementById("estoqueProduto-cadastrar-form").value, 10),
        tela: document.getElementById("telaProduto-cadastrar-form").value,
        processador: document.getElementById("processadorProduto-cadastrar-form").value,
        armazenamento: document.getElementById("armazenamentoProduto-cadastrar-form").value,
        memoria: document.getElementById("memoriaProduto-cadastrar-form").value,
        bateria: document.getElementById("bateriaProduto-cadastrar-form").value,
        sistema: document.getElementById("sistemaProduto-cadastrar-form").value,
        peso: document.getElementById("pesoProduto-cadastrar-form").value,
        espessura: document.getElementById("espessuraProduto-cadastrar-form").value
    };

    try {
        const response = await fetch(URL_API_PRODUTOS, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosProduto)
        });

        const data = await response.json();

        if (data && data.status === "Sucesso") {
            alert(data.mensagem || "Produto cadastrado com sucesso!");
            limparFormularioProduto();
            listarProdutos();
            listarEstoque();
            fecharModalNovoProduto();
        } else {
            alert(data.mensagem || "Erro ao cadastrar produto");
        }

    } catch (error) {
        alert("Erro na requisição. Verifique sua conexão.");
    }
}

async function atualizarDadosProduto() {
    const modal = document.getElementById('modal-editar-produto');
    const id = modal.getAttribute('data-produto-id');

    const dadosProduto = {
        marca: document.getElementById("marcaProduto-editar-form").value,
        modelo: document.getElementById("modeloProduto-editar-form").value,
        preco_compra: parseFloat(document.getElementById("valorCompraProduto-editar-form").value),
        preco_venda: parseFloat(document.getElementById("valorVendaProduto-editar-form").value),
        estoque: parseInt(document.getElementById("estoqueProduto-editar-form").value, 10),
        tela: document.getElementById("telaProduto-editar-form").value,
        processador: document.getElementById("processadorProduto-editar-form").value,
        armazenamento: document.getElementById("armazenamentoProduto-editar-form").value,
        memoria: document.getElementById("memoriaProduto-editar-form").value,
        bateria: document.getElementById("bateriaProduto-editar-form").value,
        sistema: document.getElementById("sistemaProduto-editar-form").value,
        peso: document.getElementById("pesoProduto-editar-form").value,
        espessura: document.getElementById("espessuraProduto-editar-form").value
    };

    try {
        const response = await fetch(`${URL_API_PRODUTOS}/${id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dadosProduto)
        });

        const data = await response.json();

        if (data && data.status === "Sucesso") {
            alert(data.mensagem || "Produto editado com sucesso!");
            limparFormularioProduto();
            listarProdutos();
            listarEstoque();
            fecharModalEditarProduto();
        } else {
            alert(data.mensagem || "Erro ao editar dados do produto");
        }

    } catch (error) {
        alert("Erro na requisição. Verifique sua conexão.");
    }
}

async function listarEstoque() {
    const tabelaEstoque = document.querySelector("#tabela-estoque tbody");
    tabelaEstoque.innerHTML = "";

    try {
        const response = await fetch(`${URL_API_PRODUTOS}/estoque`, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        const data = await response.json();

        if (data && data.status === "Sucesso") {
            data.data.forEach(produto => {
                const tr = document.createElement("tr");
                tr.innerHTML = `
                    <td>${produto.modelo}</td>
                    <td>${produto.estoque}</td>
                `;
                tabelaEstoque.appendChild(tr);
            });
        } else {
            alert(data.mensagem || "Erro ao carregar estoque");
        }

    } catch (error) {
        console.error("Erro na listagem:", error);
        alert("Erro na requisição: " + error.message);
    }
}

async function exibirProdutoPorId(id) {
    try {
        const response = await fetch(`${URL_API_PRODUTOS}/${id}`);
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

async function listarProdutos() {
    const tabelaProdutos = document.querySelector(".tabela-produtos tbody");
    tabelaProdutos.innerHTML = "";

    try {
        const response = await fetch(URL_API_PRODUTOS, {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        const data = await response.json();

        if (data && data.status === "Sucesso") {
            const produtos = data.data;

            tabelaProdutos.innerHTML = produtos.map(produto => `
                <tr>
                    <td>${produto.id}</td>
                    <td>${produto.marca}</td>
                    <td>${produto.modelo}</td>
                    <td>${produto.armazenamento}</td>
                    <td>${produto.bateria}</td>
                    <td>${produto.memoria}</td>
                    <td>${produto.estoque}</td>
                    <td>
                        <button class='editar-button' onclick="abrirModalEditarProduto(${produto.id})">
                            <img src="assets/icons/edit-icon.svg" alt="editar">
                        </button>
                    </td>
                </tr>
            `).join('');

            let estoqueTotal = 0;
            let valorCompraTotal = 0;
            let valorVendaTotal = 0;

            produtos.forEach(produto => {

                estoqueTotal += Number(produto.estoque) || 0;
                valorCompraTotal += Number(produto.preco_compra) || 0;
                valorVendaTotal += Number(produto.preco_venda) || 0;
            });

            const lucroTotal = valorVendaTotal - valorCompraTotal;
            
            document.getElementById("estoqueProdutos-total").innerText = estoqueTotal;

            const formatar = (valor) => valor.toLocaleString('pt-br', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

            document.getElementById("valorCusto-total").innerText = formatar(valorCompraTotal);
            document.getElementById("valorVenda-total").innerText = formatar(valorVendaTotal);
            document.getElementById("lucroEstimado").innerText = formatar(lucroTotal);
        }
    } catch (error) {
        alert("Não foi possível conectar ao servidor.");
    }
}

// Função para deletar um produto pelo ID
function deletarProdutoPorId(id) {
    fetch(`${URL_API_PRODUTOS}/${id}`, {
        method: "DELETE"
    })
        .then(response => response.json())

        .then(data => {
            if (response.status === 200) {
                alert(data.mensagem)
            } else { }
        })
}

// Função para limpar Formulário de cadastro de Produto
function limparFormularioProduto() {
    document.getElementById("marcaProduto-cadastrar-form").value = "",
        document.getElementById("modeloProduto-cadastrar-form").value = "",
        document.getElementById("valorCompraProduto-cadastrar-form").value = "",
        document.getElementById("valorVendaProduto-cadastrar-form").value = "",
        document.getElementById("estoqueProduto-cadastrar-form").value = "",
        document.getElementById("telaProduto-cadastrar-form").value = "",
        document.getElementById("processadorProduto-cadastrar-form").value = "",
        document.getElementById("armazenamentoProduto-cadastrar-form").value = "",
        document.getElementById("memoriaProduto-cadastrar-form").value = "",
        document.getElementById("bateriaProduto-cadastrar-form").value = "",
        document.getElementById("sistemaProduto-cadastrar-form").value = "",
        document.getElementById("pesoProduto-cadastrar-form").value = "",
        document.getElementById("espessuraProduto-cadastrar-form").value = ""
}