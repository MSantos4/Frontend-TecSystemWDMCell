// listar Última venda
const URL_API_CAIXA = "http://localhost:8080/caixa";

function listarUltimaVenda() {
    const tabelaUltimasVendas = document.querySelector(".tabela-ultimas-vendas tbody");
    tabelaUltimasVendas.innerHTML = "";

    fetch(`${URL_API_CAIXA}`)
        .then(response => response.json())
        .then(data => {
            if (data && data.status === "Sucesso") {
                console.log(data.venda);
                const venda = data.data;

                const row = document.createElement("tr");

                const marca = document.createElement("td");
                marca.textContent = venda.marca;
                row.appendChild(marca);

                const modelo = document.createElement("td");
                modelo.textContent = venda.modelo;
                row.appendChild(modelo);

                tabelaUltimasVendas.appendChild(row);
            } else {
                alert(data.mensagem);
            }
        });
}

async function listarVendas() {
    const tabelaVendas = document.querySelector(".tabela-vendas tbody");
    tabelaVendas.innerHTML = "";

    const response = await fetch(`${URL_API_CAIXA}/todos`);
    const data = await response.json();

    if (data && data.status === "Sucesso") {
        data.data.forEach(venda => {
                    const tr = document.createElement("tr"); 
                    tr.innerHTML = `
                        <td>${venda.id}</td>
                        <td>${venda.cliente}</td>
                        <td>${venda.quantidadeItens}</td>
                        <td>${venda.valorTotal}</td>
                    `;
                    tabelaVendas.appendChild(tr);
                });
    }

}

