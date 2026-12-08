async function abrirPerfil() {
    const id = new URLSearchParams(location.search).get('id');
    if (!/^[1-9]\d*$/.test(id || '')) {
        mensagem('Empresa não encontrada.', true);
        return;
    }
    try {
        const empresa = await api('/api/empresas/' + id);
        for (const campo of ['nome', 'categoria', 'descricao', 'telefone', 'email']) {
            document.getElementById(campo).textContent = empresa[campo] || '';
        }

        const lista = document.getElementById('servicos');
        for (const servico of listaDeServicos(empresa.servicos)) {
            const item = document.createElement('li');
            item.textContent = servico;
            lista.append(item);
        }

        if (/^https?:\/\//i.test(empresa.website || '')) {
            const site = document.getElementById('website');
            site.href = empresa.website;
            site.hidden = false;
        }
        document.getElementById('perfil').hidden = false;
    } catch (erro) {
        mensagem(erro.message, true);
    }
}

abrirPerfil();
