function alterarQuantidade(id, valor) {
    const campo = document.getElementById(id);
    let quantidade = Number(campo.textContent) + valor;

    if (quantidade < 0) {
        quantidade = 0;
    }

    campo.textContent = quantidade;
}
const produtos = [
    { id: 'quantidade-colar', nome: 'Colar de Prata com Pedra', preco: 150 },
    { id: 'quantidade-anel', nome: 'Anel de Ouro com Pedras', preco: 300 },
    { id: 'quantidade-brincos', nome: 'Brincos de Prata Brilhante', preco: 500 },
    { id: 'quantidade-pulseira', nome: 'Pulseira de Prata', preco: 400 }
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
            resumo += quantidade + 'x ' + produto.nome + ': ' + formatar(subtotal) + '\n';
            total += subtotal;
        }
    }

    document.getElementById('resumo').textContent = resumo || 'Seu carrinho está vazio.';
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