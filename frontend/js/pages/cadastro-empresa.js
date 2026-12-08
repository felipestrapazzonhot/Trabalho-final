const form = document.getElementById('form');
const entrar = document.getElementById('entrar');
const id = new URLSearchParams(location.search).get('id');

async function abrirFormulario() {
    try {
        const usuarioId = await usuarioLogado();
        if (id !== null) {
            if (!/^[1-9]\d*$/.test(id)) throw new Error('Empresa não encontrada.');
            const empresa = await api('/api/empresas/' + id);
            if (Number(empresa.usuario_id) !== usuarioId) {
                throw new Error('Você só pode editar suas próprias empresas.');
            }
            document.getElementById('titulo').textContent = 'Editar empresa';
            for (const campo of ['nome', 'descricao', 'telefone', 'email', 'website']) {
                form.elements[campo].value = empresa[campo] || '';
            }
            const categoria = form.elements.categorias;
            if (empresa.categoria && !Array.from(categoria.options).some(opcao => opcao.value === empresa.categoria)) {
                categoria.add(new Option(empresa.categoria));
            }
            categoria.value = empresa.categoria || '';
            form.elements.servicos.value = listaDeServicos(empresa.servicos).join('\n');
        }
        mensagem('');
        form.hidden = false;
    } catch (erro) {
        entrar.hidden = erro.status !== 401;
        mensagem(erro.status === 401 ? 'Entre para gerenciar suas empresas.' : erro.message, erro.status !== 401);
    }
}

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(form));
    for (const campo of Object.keys(dados)) dados[campo] = dados[campo].trim();
    dados.servicos = dados.servicos.split('\n').map(servico => servico.trim()).filter(Boolean);

    if (dados.servicos.length < 1 || dados.servicos.length > 4) {
        mensagem('Informe entre um e quatro serviços.', true);
        return;
    }

    const botao = form.querySelector('button');
    botao.disabled = true;
    mensagem('Salvando empresa…');
    try {
        if (id === null) await api('/api/empresas', 'POST', dados);
        else await api('/api/empresas/' + id, 'PUT', dados);
        location.href = 'dashboard.html?salvo=1';
    } catch (erro) {
        entrar.hidden = erro.status !== 401;
        mensagem(erro.message, true);
        botao.disabled = false;
    }
});

abrirFormulario();
