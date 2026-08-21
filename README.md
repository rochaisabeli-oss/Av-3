# Cadastro de Produtos

Projeto simples de cadastro e listagem de produtos, desenvolvido com Node.js, Express e uma interface web em HTML, CSS e JavaScript.

## Sobre o projeto

A aplicacao permite cadastrar produtos informando nome, preco e quantidade. Os produtos cadastrados sao salvos em um arquivo JSON local, usado como um banco de dados simples para fins de estudo e pratica.

Ao abrir a pagina, o sistema busca os produtos ja cadastrados e exibe tudo em uma tabela.

## Funcionalidades

- Cadastro de produtos
- Listagem de produtos cadastrados
- Validacao basica dos campos no servidor
- Armazenamento dos dados em arquivo JSON
- Interface web simples para interacao com a API

## Tecnologias utilizadas

- Node.js
- Express
- HTML
- CSS
- JavaScript
- JSON

## Estrutura do projeto

```text
.
|-- public/
|   |-- index.html
|   |-- script.js
|   `-- style.css
|-- bancoDeDadosFalso.json
|-- package.json
|-- package-lock.json
`-- server.js
```

## Como executar

1. Instale as dependencias:

```bash
npm install
```

2. Inicie o servidor:

```bash
npm start
```

3. Acesse no navegador:

```text
http://localhost:3000
```

## Rotas da API

### Listar produtos

```http
GET /produtos
```

Retorna todos os produtos cadastrados.

### Cadastrar produto

```http
POST /produtos
```

Exemplo de corpo da requisicao:

```json
{
  "nome": "Produto exemplo",
  "preco": 25.9,
  "quantidade": 3
}
```

## Validacoes

O servidor valida se:

- O nome foi informado e nao esta vazio
- O preco e um numero maior que zero
- A quantidade e um numero inteiro maior ou igual a zero

## Observacao

Este projeto usa o arquivo `bancoDeDadosFalso.json` como banco de dados. Por isso, ele e indicado para estudos e testes locais, nao para uso em producao.
