function alterarQuantidade(id, valor) {
    const campo = document.getElementById(id);
    let quantidade = Number(campo.textContent) + valor;

    if (quantidade < 0) {
        quantidade = 0;
    }

    campo.textContent = quantidade;
}