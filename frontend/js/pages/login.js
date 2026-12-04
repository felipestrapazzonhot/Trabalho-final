const form = document.getElementById('formLogin');

form.addEventListener('submit', async (event) => {

    event.preventDefault();

    const dados = {
        email: document.getElementById('email').value,
        senha: document.getElementById('senha').value
    };

    const resposta = await fetch('/api/auth/login', {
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