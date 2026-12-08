async function api(caminho, metodo = 'GET', dados) {
    if (location.protocol === 'file:') {
        throw new Error('Abra o projeto pelo servidor para acessar os dados.');
    }

    let resposta;
    try {
        resposta = await fetch(caminho, {
            method: metodo,
            headers: dados ? { 'Content-Type': 'application/json' } : undefined,
            body: dados ? JSON.stringify(dados) : undefined,
            signal: AbortSignal.timeout(8000)
        });
    } catch {
        throw new Error('O servidor não respondeu. Confira se ele está ligado.');
    }

    const json = resposta.headers.get('content-type')?.includes('application/json');
    const resultado = json ? await resposta.json() : null;
    if (!resposta.ok) {
        const erro = new Error(resultado?.mensagem || 'O servidor não conseguiu concluir a operação.');
        erro.status = resposta.status;
        throw erro;
    }
    return resultado;
}

function mensagem(texto, erro = false) {
    const elemento = document.getElementById('mensagem');
    elemento.textContent = texto;
    elemento.classList.toggle('erro', erro);
}

function listaDeServicos(valor) {
    if (Array.isArray(valor)) return valor;
    if (!valor) return [];
    try {
        const lista = JSON.parse(valor);
        if (Array.isArray(lista)) return lista;
    } catch {
        // Alguns registros antigos têm um serviço armazenado como texto.
    }
    return [valor];
}

function cartao(empresa, pasta = '') {
    const artigo = document.createElement('article');
    artigo.className = 'painel';
    const categoria = document.createElement('p');
    categoria.className = 'categoria';
    categoria.textContent = empresa.categoria || 'Sem categoria';
    const nome = document.createElement('h3');
    nome.textContent = empresa.nome;
    const perfil = document.createElement('a');
    perfil.href = pasta + 'empresa.html?id=' + encodeURIComponent(empresa.id);
    perfil.textContent = 'Ver perfil →';
    artigo.append(categoria, nome, perfil);
    return artigo;
}

async function usuarioLogado() {
    const sessao = await api('/api/auth/me');
    // A rota atual escreve o ID na mensagem. Aceita também um campo id no JSON.
    const id = sessao?.id ?? sessao?.mensagem?.match(/ID:\s*(\d+)\s*$/)?.[1];
    if (!id) throw new Error('Não foi possível identificar sua conta.');
    return Number(id);
}
