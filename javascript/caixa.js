let carrinho = []; 
let clienteSelecionadoId = null;
let funcionarioLogadoId = localStorage.getItem("id"); 

const URL_CLIENTES = "http://localhost:8080/clientes";
const URL_PRODUTOS = "http://localhost:8080/produtos";

async function carregarSelectsCaixa() {
    try {
        const [resClientes, resProdutos] = await Promise.all([
            fetch(URL_CLIENTES),
            fetch(URL_PRODUTOS)
        ]);

        const corpoClientes = await resClientes.json();
        const corpoProdutos = await resProdutos.json();

        popularSelectClientes(corpoClientes.data);
        popularSelectProdutos(corpoProdutos.data);
    } catch (error) {
        console.error("Erro ao carregar dados:", error);
    }
}

function popularSelectProdutos(produtos) {
    const select = document.getElementById("produtos");
    select.innerHTML = '<option value="">Selecione um Produto</option>';

    produtos.forEach(prod => {
        const option = document.createElement("option");
        option.value = prod.id;

        const preco = prod.preco_venda.parsedValue || prod.preco_venda;
        
        option.dataset.preco = preco;
        option.dataset.estoque = prod.estoque;

        option.textContent = `${prod.marca} ${prod.modelo} - R$ ${preco} (Qtd: ${prod.estoque})`;
        select.appendChild(option);
    });
}

function popularSelectClientes(clientes) {
    const select = document.getElementById("clientes");
    select.innerHTML = '<option value="">Selecione um Cliente</option>';
    
    clientes.forEach(cli => {
        const option = document.createElement("option");
        option.value = cli.id;
        option.textContent = `${cli.nome} - CPF: ${cli.cpf}`;
        select.appendChild(option);
    });
}

window.onload = carregarSelectsCaixa;

function adicionarAoCarrinho() {
    const selectProd = document.getElementById("produtos");
    const opcao = selectProd.options[selectProd.selectedIndex];

    if (!selectProd.value) return alert("Selecione um produto!");

    const estoqueAtual = parseInt(opcao.dataset.estoque);
    if (estoqueAtual <= 0) return alert("Produto sem estoque!");

    const item = {
        produtoId: parseInt(selectProd.value),
        nome: opcao.text.split(' - ')[0],
        quantidade: 1,
        valor: parseFloat(opcao.dataset.preco)
    };

    carrinho.push(item);
    atualizarTabelaCarrinho();
}


function atualizarTabelaCarrinho() {
    const tbody = document.querySelector(".tela-caixa-conteudo table tbody");
    const inputTotal = document.getElementById("valor-final-input");
    
    tbody.innerHTML = "";

    let totalGeral = 0;

    carrinho.forEach((item) => {
        totalGeral += item.valor;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.modelo}</td>
            <td>R$ ${item.valor.toFixed(2)}</td>
            <td>
                <button onclick="removerDoCarrinho(${item.idTemp})" style="color: red; border: none; background: none; cursor: pointer;">
                    Remover
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    if (inputTotal) {
        inputTotal.value = totalGeral.toFixed(2);
    }
}

function removerDoCarrinho(idTemp) {
    carrinho = carrinho.filter(item => item.idTemp !== idTemp);
    atualizarTabelaCarrinho();
}