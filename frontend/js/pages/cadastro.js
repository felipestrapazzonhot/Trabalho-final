const form = document.getElementById('form');

form.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const botao = form.querySelector('button');
    botao.disabled = true;
    try {
        await api('/api/usuarios', 'POST', Object.fromEntries(new FormData(form)));
        location.href = 'login.html?cadastro=ok';
    } catch (erro) {
        mensagem(erro.message, true);
        botao.disabled = false;
    }
});
