const form = document.getElementById('formCadastroEmpresa');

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






const LIMITE = 4;
    let servicos = []; // <-- SEU ARRAY FICA AQUI

    const input = document.getElementById('servicoInput');
    const btnAdd = document.getElementById('btnAdd');
    const tagsContainer = document.getElementById('tagsContainer');
    const contador = document.getElementById('contador');
    const hiddenInput = document.getElementById('servicosHidden');

    function atualizarTela() {
      tagsContainer.innerHTML = '';

      // Cria visualmente cada tag
      servicos.forEach((servico, index) => {
        const tag = document.createElement('div');
        tag.className = 'tag';
        tag.innerHTML = `${servico} <span onclick="removerServico(${index})">×</span>`;
        tagsContainer.appendChild(tag);
      });

      // Atualiza o input oculto em formato JSON para o SQLite
      hiddenInput.value = JSON.stringify(servicos);
      contador.textContent = `${servicos.length} de ${LIMITE} serviços adicionados`;

      // Bloqueia o campo se atingir o limite de 4
      const atingiuLimite = servicos.length >= LIMITE;
      input.disabled = atingiuLimite;
      btnAdd.disabled = atingiuLimite;
      input.placeholder = atingiuLimite ? 'Limite máximo atingido' : 'Ex: Consultoria, Design...';
    }

    function adicionarServico() {
      const valor = input.value.trim();

      // Validações: não vazio, dentro do limite e sem duplicados
      if (valor && servicos.length < LIMITE && !servicos.includes(valor)) {
        servicos.push(valor);
        input.value = '';
        atualizarTela();
      }
      input.focus();
    }

    function removerServico(index) {
      servicos.splice(index, 1);
      atualizarTela();
    }

    // Eventos de clique e tecla Enter
    btnAdd.addEventListener('click', adicionarServico);
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault(); // Evita enviar o formulário ao apertar Enter
        adicionarServico();
      }
    });

    // Exemplo de envio do formulário
    document.getElementById('formCadastroEmpresa').addEventListener('submit', (e) => {
      e.preventDefault();
      console.log('Array JS:', servicos);
      console.log('String JSON para salvar no SQLite:', hiddenInput.value);
      alert('Salvo! Veja o console (F12) para ver o array gerado.');
    });