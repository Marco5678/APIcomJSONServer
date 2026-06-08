# Cadastro de livros com React, Vite e JSON Server

Aplicação desenvolvida para consumir uma API fake criada com JSON Server. O sistema lista livros cadastrados e permite inserir novos registros usando requisições HTTP.

## Funcionalidades

- Projeto criado com React + Vite.
- API fake configurada no arquivo `db.json`.
- Listagem de livros consumida com `fetch`.
- Uso de `useState` e `useEffect`.
- Formulário com campos de título, autor, categoria e ano.
- Cadastro de novos livros com requisição `POST`.
- Atualização automática da lista após o cadastro.

## Como executar

Instale as dependências:

```bash
npm install
```

Inicie o JSON Server em um terminal:

```bash
npm run api
```

Inicie o React com Vite em outro terminal:

```bash
npm run dev
```

A API ficará disponível em:

```text
http://localhost:3001/livros
```

O Vite mostrará no terminal o endereço para abrir a aplicação no navegador.

Nome: Marco Aurélio Pugliese Júnior
