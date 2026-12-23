const { createClient } = supabase;
const banco = createClient(
    'https://jpvyhtcfqzkyhkvqsfti.supabase.co',
    'sb_publishable_LlGqyDwV5b4_XDQM9CHEMQ_K85Q_zXF'
);

function alterarQuantidade(id, valor) {
    const campo = document.getElementById(id);
    let quantidade = Number(campo.textContent) + valor;

    if (quantidade < 0) {
        quantidade = 0;
    }

    campo.textContent = quantidade;
}
const produtos = [
    { id: 'quantidade-colar', nome: 'Colar de Prata com Pedra', preco: 150, imagem: 'imagens/produtos/colarprata.png' },
    { id: 'quantidade-anel', nome: 'Anel de Ouro com Pedras', preco: 300, imagem: 'imagens/produtos/anelouro.png' },
    { id: 'quantidade-brincos', nome: 'Brincos de Prata Brilhante', preco: 500, imagem: 'imagens/produtos/brincospratabrilho.png' },
    { id: 'quantidade-pulseira', nome: 'Pulseira de Prata', preco: 400, imagem: 'imagens/produtos/pulseiradeprata.png' }
];

function formatar(valor) {
    return valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function abrirCarrinho() {
    let resumo = '';
    let total = 0;

    for (const produto of produtos) {
        const quantidade = Number(document.getElementById(produto.id).textContent);

        if (quantidade > 0) {
            const subtotal = quantidade * produto.preco;
            resumo += '<div class="item">' + '<img src="' + produto.imagem + '" width="60">'+ '<div>' + produto.nome + '<br>Quantidade: ' + quantidade + '</div>' + '</div>';
            total += subtotal;
        }
    }

    document.getElementById('resumo').innerHTML = resumo || 'Seu carrinho está vazio.';
    document.getElementById('total').textContent = 'Total: ' + formatar(total);
    document.getElementById('janela-carrinho').showModal();
}

function fecharCarrinho() {
    document.getElementById('janela-carrinho').close();
}

function fazerPedido() {
    const resumo = document.getElementById('resumo').textContent;
    const total = document.getElementById('total').textContent;

    if (resumo === 'Seu carrinho está vazio.') {
        alert('Escolha pelo menos um produto.');
        return;
    }

    const mensagem = 'Olá! Gostaria de fazer este pedido:\n' + resumo + total;
    window.open('https://wa.me/554896486561?text=' + encodeURIComponent(mensagem), '_blank');
}

function criarCard(produto) {
return '<div class="produto">' + '<h2>' + produto.nome + '</h2>' + '<img src="' + produto.imagem + '" alt="' + produto.nome + '" width="200">' + '</div>';
}