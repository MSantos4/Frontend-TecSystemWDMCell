// modal.js
// JavaScript para controlar a exibição do modal de novo produto

// Função para abrir o modal de novo produto
function abrirModalNovoProduto() {
    const modal = document.getElementById('modal-novo-produto');
    modal.style.display = 'flex';
}

// Função para fechar o modal de novo produto
function fecharModalNovoProduto() {
    const modal = document.getElementById('modal-novo-produto');
    modal.style.display = 'none';
}

// Função para abrir o modal de novo produto
async function abrirModalEditarProduto(id) {
    const modal = document.getElementById('modal-editar-produto');
    modal.style.display = 'flex';

    const produto = await exibirProdutoPorId(id);

    if (produto) {
        document.getElementById("marcaProduto-editar-form").value = produto.marca.toLowerCase(),
            document.getElementById("modeloProduto-editar-form").value = produto.modelo,
            document.getElementById("valorCompraProduto-editar-form").value = produto.preco_compra,
            document.getElementById("valorVendaProduto-editar-form").value = produto.preco_venda,
            document.getElementById("estoqueProduto-editar-form").value = produto.estoque,
            document.getElementById("telaProduto-editar-form").value = produto.tela,
            document.getElementById("processadorProduto-editar-form").value = produto.processador,
            document.getElementById("armazenamentoProduto-editar-form").value = produto.armazenamento,
            document.getElementById("memoriaProduto-editar-form").value = produto.memoria,
            document.getElementById("bateriaProduto-editar-form").value = produto.bateria,
            document.getElementById("sistemaProduto-editar-form").value = produto.sistema,
            document.getElementById("pesoProduto-editar-form").value = produto.peso,
            document.getElementById("espessuraProduto-editar-form").value = produto.espessura
    }

    modal.setAttribute('data-produto-id', id);
}

// Função para fechar o modal de novo produto
function fecharModalEditarProduto() {
    const modal = document.getElementById('modal-editar-produto');
    modal.style.display = 'none';
}

function salvarEdicaoProduto() {
    atualizarDadosProduto();
    fecharModalEditarCliente();
}







// Função para abrir o modal de novo produto e editar cliente
function abrirModalNovoCliente() {
    const modal = document.getElementById('modal-novo-cliente');
    modal.style.display = 'flex';
}

// Função para fechar o modal de novo produto
function fecharModalNovoCliente() {
    const modal = document.getElementById('modal-novo-cliente');
    modal.style.display = 'none';
}

// Função para abrir o modal de editar cliente
async function abrirModalEditarCliente(id) {
    const modal = document.getElementById('modal-editar-cliente');
    modal.style.display = 'flex';

    // Carregar os dados do cliente para o formulário de edição
    const cliente = await exibirClientePorId(id);

    if (cliente) {
        document.getElementById("nomeCliente-form-editar").value = cliente.nome;
        document.getElementById("cpfCliente-form-editar").value = cliente.cpf;
        document.getElementById("emailCliente-form-editar").value = cliente.email;
        document.getElementById("telefoneCliente-form-editar").value = cliente.telefone;
    }

    modal.setAttribute('data-cliente-id', id);
}

function salvarEdicaoCliente() {
    atualizarDadosCliente();
    fecharModalEditarCliente();
}

// Função para fechar o modal de editar cliente
function fecharModalEditarCliente() {
    const modal = document.getElementById('modal-editar-cliente');
    modal.style.display = 'none';
}








function abrirModalNovoFuncionario() {
    const modal = document.getElementById('modal-cadastrar-adm');
    modal.style.display = 'flex';
}

// Função para fechar o modal de novo produto
function fecharModalCadastrarFuncionario() {
    const modal = document.getElementById('modal-cadastrar-adm');
    modal.style.display = 'none';
}

async function abrirModalEditarFuncionario(id) {
    const modal = document.getElementById('modal-editar-adm');
    modal.style.display = 'flex';

    const funcionario = await exibirFuncionarioPorId(id);

    if (funcionario) {
        document.getElementById("nomeADM-editar-form").value = funcionario.nome,
        document.getElementById("cpfADM-editar-form").value = funcionario.cpf,
        document.getElementById("usuarioADM-editar-form").value = funcionario.usuario,
        document.getElementById("matriculaADM-editar-form").value = funcionario.matricula,
        document.getElementById("nivelPermissaoAdm-editar-form").value = funcionario.nivel_permissao
    }
      modal.setAttribute('data-adm-id', id);   
}

// Função para fechar o modal de novo produto
function fecharModalEditarFuncionario() {
    const modal = document.getElementById('modal-editar-adm');
    modal.style.display = 'none';
}

function salvarEdicaoFuncionario() {
    editarDadosFuncionario();
    fecharModalEditarFuncionario();
}

