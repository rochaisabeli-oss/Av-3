const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware para receber JSON
app.use(express.json());

// Middleware para servir arquivos estáticos
app.use(express.static('public'));

// Caminho do arquivo JSON
const caminhoJSON = path.join(__dirname, 'bancoDeDadosFalso.json');

// Função auxiliar para ler o arquivo JSON
function lerProdutos() {
  try {
    const dados = fs.readFileSync(caminhoJSON, 'utf-8');
    return JSON.parse(dados);
  } catch (erro) {
    console.error('Erro ao ler JSON:', erro);
    return [];
  }
}

// Função auxiliar para salvar o arquivo JSON
function salvarProdutos(produtos) {
  try {
    fs.writeFileSync(caminhoJSON, JSON.stringify(produtos, null, 2), 'utf-8');
    return true;
  } catch (erro) {
    console.error('Erro ao salvar JSON:', erro);
    return false;
  }
}

// Função para validar produto
function validarProduto(produto) {
  const erros = [];

  if (!produto.nome || produto.nome.trim() === '') {
    erros.push('Nome não pode estar vazio');
  }

  if (produto.preco === undefined || produto.preco === null) {
    erros.push('Preço é obrigatório');
  } else if (parseFloat(produto.preco) <= 0) {
    erros.push('Preço deve ser maior que zero');
  }

  if (produto.quantidade === undefined || produto.quantidade === null) {
    erros.push('Quantidade é obrigatória');
  } else if (parseInt(produto.quantidade) < 0) {
    erros.push('Quantidade não pode ser negativa');
  }

  return {
    valido: erros.length === 0,
    erros: erros
  };
}

// Rota GET - Buscar todos os produtos
app.get('/produtos', (req, res) => {
  const produtos = lerProdutos();
  res.json(produtos);
});

// Rota POST - Cadastrar novo produto
app.post('/produtos', (req, res) => {
  const { nome, preco, quantidade } = req.body;

  // Validar dados recebidos
  const validacao = validarProduto({ nome, preco, quantidade });

  if (!validacao.valido) {
    return res.status(400).json({
      sucesso: false,
      mensagem: 'Dados inválidos',
      erros: validacao.erros
    });
  }

  // Ler produtos existentes
  const produtos = lerProdutos();

  // Gerar novo ID
  const novoId = produtos.length > 0 
    ? Math.max(...produtos.map(p => p.id)) + 1 
    : 1;

  // Criar novo produto
  const novoProduto = {
    id: novoId,
    nome: nome.trim(),
    preco: parseFloat(preco),
    quantidade: parseInt(quantidade)
  };

  // Adicionar ao array
  produtos.push(novoProduto);

  // Salvar no arquivo
  const salvo = salvarProdutos(produtos);

  if (!salvo) {
    return res.status(500).json({
      sucesso: false,
      mensagem: 'Erro ao salvar produto'
    });
  }

  res.status(201).json({
    sucesso: true,
    mensagem: 'Produto cadastrado com sucesso',
    produto: novoProduto
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
  console.log(`Pressione Ctrl+C para parar o servidor`);
});
