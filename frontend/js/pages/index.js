async function mostrarEmpresas() {
    try {
        const empresas = await api('/api/empresas');
        const lista = document.getElementById('lista');
        lista.replaceChildren(...empresas.slice(0, 3).map(empresa => cartao(empresa, 'pages/')));
        if (!empresas.length) mensagem('Nenhuma empresa cadastrada ainda.');
    } catch (erro) {
        mensagem(erro.message, true);
    }
}

mostrarEmpresas();
