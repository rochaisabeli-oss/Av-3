// Elementos do DOM
const formulario = document.getElementById('formularioProduto');
const inputNome = document.getElementById('nome');
const inputPreco = document.getElementById('preco');
const inputQuantidade = document.getElementById('quantidade');
const corpoProdutos = document.getElementById('corpoProdutos');
const mensagemFeedback = document.getElementById('mensagemFeedback');

// Evento de envio do formulário
formulario.addEventListener('submit', async (e) => {
  e.preventDefault();
  
  // Capturar dados do formulário
  const produto = {
    nome: inputNome.value,
    preco: parseFloat(inputPreco.value),
    quantidade: parseInt(inputQuantidade.value)
  };

  try {
    // Enviar dados para o servidor
    const resposta = await fetch('/produtos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(produto)
    });

    const dados = await resposta.json();

    if (resposta.ok) {
      // Sucesso
      mostrarMensagem('Produto cadastrado com sucesso!', 'sucesso');
      
      // Limpar formulário
      formulario.reset();
      
      // Buscar e atualizar tabela
      await buscarEAtualizarProdutos();
    } else {
      // Erro do servidor
      const mensagem = dados.erros 
        ? dados.erros.join(', ') 
        : dados.mensagem || 'Erro ao cadastrar produto';
      
      mostrarMensagem('Erro: ' + mensagem, 'erro');
    }
  } catch (erro) {
    console.error('Erro na requisição:', erro);
    mostrarMensagem('Erro ao conectar com o servidor', 'erro');
  }
});

// Função para buscar produtos do servidor
async function buscarProdutos() {
  try {
    const resposta = await fetch('/produtos');
    const produtos = await resposta.json();
    return produtos;
  } catch (erro) {
    console.error('Erro ao buscar produtos:', erro);
    return [];
  }
}

// Função para atualizar a tabela com os produtos
function atualizarTabela(produtos) {
  corpoProdutos.innerHTML = '';

  if (produtos.length === 0) {
    corpoProdutos.innerHTML = '<tr class="vazio"><td colspan="4">Nenhum produto cadastrado ainda</td></tr>';
    return;
  }

  produtos.forEach((produto) => {
    const linha = document.createElement('tr');
    
    // Formatar preço como moeda brasileira
    const precoFormatado = new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(produto.preco);

    linha.innerHTML = `
      <td>${produto.id}</td>
      <td>${produto.nome}</td>
      <td>${precoFormatado}</td>
      <td>${produto.quantidade}</td>
    `;
    
    corpoProdutos.appendChild(linha);
  });
}

// Função para buscar e atualizar tabela
async function buscarEAtualizarProdutos() {
  const produtos = await buscarProdutos();
  atualizarTabela(produtos);
}

// Função para mostrar mensagens de feedback
function mostrarMensagem(texto, tipo) {
  mensagemFeedback.textContent = texto;
  mensagemFeedback.className = 'mensagem ' + tipo;
  mensagemFeedback.style.display = 'block';

  // Limpar mensagem após 3 segundos
  setTimeout(() => {
    mensagemFeedback.style.display = 'none';
  }, 3000);
}

// Carregar produtos ao abrir a página
window.addEventListener('load', () => {
  buscarEAtualizarProdutos();
});
