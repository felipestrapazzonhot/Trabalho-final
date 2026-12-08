const form = document.getElementById('form');

if (new URLSearchParams(location.search).has('cadastro')) {
    mensagem('Conta criada. Entre para continuar.');
}

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const botao = form.querySelector('button');
    botao.disabled = true;
    try {
        await api('/api/auth/login', 'POST', Object.fromEntries(new FormData(form)));
        location.href = 'dashboard.html';
    } catch (erro) {
        mensagem(erro.message, true);
        botao.disabled = false;
    }
});
