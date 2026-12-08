const painel = document.getElementById('painel');
const entrar = document.getElementById('entrar');
const lista = document.getElementById('lista');

async function excluirEmpresa(empresa, artigo, botao) {
    if (!confirm('Excluir a empresa ' + empresa.nome + '?')) return;
    botao.disabled = true;
    try {
        await api('/api/empresas/' + empresa.id, 'DELETE');
        artigo.remove();
        mensagem(lista.children.length ? 'Empresa excluída.' : 'Empresa excluída. Seu painel está vazio.');
    } catch (erro) {
        mensagem(erro.status === 404 ? 'A empresa não está mais disponível ou a exclusão ainda não está ativa.' : erro.message, true);
        botao.disabled = false;
    }
}

function mostrarEmpresa(empresa) {
    const artigo = cartao(empresa);
    const acoes = document.createElement('div');
    acoes.className = 'acoes acoes-cartao';
    const editar = document.createElement('a');
    editar.className = 'botao secundario';
    editar.href = 'cadastro-empresa.html?id=' + empresa.id;
    editar.textContent = 'Editar';
    const excluir = document.createElement('button');
    excluir.className = 'botao perigo';
    excluir.textContent = 'Excluir';
    excluir.addEventListener('click', () => excluirEmpresa(empresa, artigo, excluir));
    acoes.append(editar, excluir);
    artigo.append(acoes);
    lista.append(artigo);
}

async function abrirPainel() {
    try {
        const id = await usuarioLogado();
        painel.hidden = false;
        const empresas = await api('/api/empresas');
        const minhas = empresas.filter(empresa => Number(empresa.usuario_id) === id);
        minhas.forEach(mostrarEmpresa);
        const salvou = new URLSearchParams(location.search).has('salvo');
        mensagem(salvou ? 'Empresa salva.' : minhas.length ? '' : 'Você ainda não tem empresas cadastradas.');
    } catch (erro) {
        entrar.hidden = erro.status !== 401;
        mensagem(erro.status === 401 ? 'Entre para gerenciar suas empresas.' : erro.message, erro.status !== 401);
    }
}

const sair = document.getElementById('sair');
sair.addEventListener('click', async () => {
    sair.disabled = true;
    try {
        await api('/api/auth/logout', 'POST');
        location.href = 'login.html';
    } catch (erro) {
        mensagem(erro.message, true);
        sair.disabled = false;
    }
});

abrirPainel();
