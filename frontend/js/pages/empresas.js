const busca = document.getElementById('busca');
const lista = document.getElementById('lista');

async function carregarCatalogo() {
    try {
        const empresas = await api('/api/empresas');
        function mostrarResultado() {
            const termo = busca.value.trim().toLowerCase();
            const resultado = empresas.filter(empresa =>
                (empresa.nome + ' ' + (empresa.categoria || '')).toLowerCase().includes(termo)
            );
            lista.replaceChildren(...resultado.map(empresa => cartao(empresa)));
            mensagem(resultado.length ? '' : 'Nenhuma empresa encontrada.');
        }
        busca.addEventListener('input', mostrarResultado);
        mostrarResultado();
    } catch (erro) {
        mensagem(erro.message, true);
    }
}

carregarCatalogo();
