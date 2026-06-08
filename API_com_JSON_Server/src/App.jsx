import { useEffect, useState } from 'react'
import './App.css'

const API_URL = 'http://localhost:3001/livros'
const initialForm = {
  titulo: '',
  autor: '',
  categoria: '',
  ano: '',
}

function App() {
  const [livros, setLivros] = useState([])
  const [form, setForm] = useState(initialForm)
  const [carregando, setCarregando] = useState(true)
  const [salvando, setSalvando] = useState(false)
  const [erro, setErro] = useState('')

  async function carregarLivros() {
    try {
      setErro('')
      setCarregando(true)

      const resposta = await fetch(API_URL)

      if (!resposta.ok) {
        throw new Error('Não foi possível buscar os livros.')
      }

      const dados = await resposta.json()
      setLivros(dados)
    } catch (error) {
      setErro(error.message)
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregarLivros()
  }, [])

  function atualizarCampo(event) {
    const { name, value } = event.target
    setForm((dadosAtuais) => ({
      ...dadosAtuais,
      [name]: value,
    }))
  }

  async function cadastrarLivro(event) {
    event.preventDefault()

    const novoLivro = {
      titulo: form.titulo.trim(),
      autor: form.autor.trim(),
      categoria: form.categoria.trim(),
      ano: Number(form.ano),
    }

    if (!novoLivro.titulo || !novoLivro.autor || !novoLivro.categoria || !novoLivro.ano) {
      setErro('Preencha todos os campos para cadastrar um livro.')
      return
    }

    try {
      setErro('')
      setSalvando(true)

      const resposta = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(novoLivro),
      })

      if (!resposta.ok) {
        throw new Error('Não foi possível cadastrar o livro.')
      }

      setForm(initialForm)
      await carregarLivros()
    } catch (error) {
      setErro(error.message)
    } finally {
      setSalvando(false)
    }
  }

  return (
    <main className="app">
      <section className="topo">
        <div>
          <h1>Cadastro de livros</h1>
          <p>
            Cadastre livros na API fake local e acompanhe a lista atualizada na tela.
          </p>
        </div>
        <div className="resumo">
          <strong>{livros.length}</strong>
          <span>livros cadastrados</span>
        </div>
      </section>

      <section className="conteudo">
        <form className="formulario" onSubmit={cadastrarLivro}>
          <h2>Novo livro</h2>

          <label>
            Título
            <input
              type="text"
              name="titulo"
              value={form.titulo}
              onChange={atualizarCampo}
              placeholder="Ex.: Dom Casmurro"
            />
          </label>

          <label>
            Autor
            <input
              type="text"
              name="autor"
              value={form.autor}
              onChange={atualizarCampo}
              placeholder="Ex.: Machado de Assis"
            />
          </label>

          <label>
            Categoria
            <input
              type="text"
              name="categoria"
              value={form.categoria}
              onChange={atualizarCampo}
              placeholder="Ex.: Romance"
            />
          </label>

          <label>
            Ano
            <input
              type="number"
              name="ano"
              value={form.ano}
              onChange={atualizarCampo}
              placeholder="Ex.: 1899"
              min="1"
            />
          </label>

          {erro && <p className="erro">{erro}</p>}

          <button type="submit" disabled={salvando}>
            {salvando ? 'Salvando...' : 'Cadastrar livro'}
          </button>
        </form>

        <section className="lista">
          <div className="lista-cabecalho">
            <h2>Livros cadastrados</h2>
            <button type="button" className="botao-secundario" onClick={carregarLivros}>
              Atualizar
            </button>
          </div>

          {carregando ? (
            <p className="estado">Carregando livros...</p>
          ) : livros.length === 0 ? (
            <p className="estado">Nenhum livro cadastrado ainda.</p>
          ) : (
            <div className="grade">
              {livros.map((livro) => (
                <article className="livro" key={livro.id}>
                  <span>{livro.categoria}</span>
                  <h3>{livro.titulo}</h3>
                  <p>{livro.autor}</p>
                  <small>Ano: {livro.ano}</small>
                </article>
              ))}
            </div>
          )}
        </section>
      </section>
    </main>
  )
}

export default App
