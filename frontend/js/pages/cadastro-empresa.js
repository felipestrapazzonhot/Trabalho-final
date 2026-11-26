const form = document.getElementById('formCadastroUser');

form.addEventListener('submit', async (event) => {

    event.preventDefault();

    const dados = {
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        senha: document.getElementById('senha').value
    };

    const resposta = await fetch('/api/usuarios', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(dados)
    });

    console.log(resposta.status);
    const retorno = await resposta.json();

    document.getElementById('mensagem').textContent = retorno.mensagem;
});