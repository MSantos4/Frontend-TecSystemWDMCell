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
        idTemp: Date.now() + Math.random(), 
        produtoId: parseInt(selectProd.value),
        nome: opcao.text.split(' - ')[0],
        quantidade: 1,
        valor: parseFloat(opcao.dataset.preco)
    };

    carrinho.push(item);
    atualizarTabelaCarrinho();
}


function atualizarTabelaCarrinho() {
    const tbody = document.querySelector("#carrinho tbody");
     
    const inputTotal = document.getElementById("valor-final-input");
    
    tbody.innerHTML = "";

    let totalGeral = 0;

    carrinho.forEach((item) => {
        totalGeral += item.valor;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.nome}</td>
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


// Desconto incial
let descontoGlobal = 0;

function aplicarDesconto() {
   const inputDesc = document.getElementById("descontoPagamento-form");
    const valor = parseFloat(inputDesc.value);

    if (isNaN(valor) || valor < 0 || valor > 100) {
        alert("Insira um desconto válido (0-100)%");
        return;
    }

    descontoGlobal = valor;
    atualizarTabelaCarrinho();
    alert(`Desconto de ${valor}% aplicado!`);
}

function gerarVenda() {
    const clienteId = document.getElementById("clientes").value;
    const metodoPagamento = document.querySelector(".right-panel-cashierC .select-cashierC").value;
    
    // Validações
    if (!clienteId) return alert("Selecione um cliente!");
    if (carrinho.length === 0) return alert("Carrinho vazio!");
    if (metodoPagamento.includes("Método")) return alert("Selecione a forma de pagamento!");

    // Cálculos de valores
    const totalBruto = carrinho.reduce((acc, item) => acc + item.valor, 0);
    const valorDescontoMoeda = descontoGlobal

    const venda = {
        pedido: {
            clienteId: parseInt(clienteId),
            funcionarioId: parseInt(localStorage.getItem("id")),
            itens: carrinho.map(item => ({
                produtoId: item.produtoId,
                quantidade: item.quantidade
            }))
        },
        caixa: {
            tipoTransacao: metodoPagamento,
            valor: totalBruto,            
            desconto: valorDescontoMoeda   
        }
    };
    return venda;
}

async function finalizarVenda() {
    const dadosVenda = gerarVenda();
    
    if (!dadosVenda) return;

    try {
        const response = await fetch("http://localhost:8080/caixa", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(dadosVenda)
        });

        const data = await response.json();

        if (data.status === "Sucesso") {
            alert(data.mensagem);
            location.reload(); 
            document.getElementById("valor-final-input").value = "";
        } else {
            alert(response.mensagem);
        }
    } catch (error) {
        console.error("Erro na requisição:", error);
    }
}