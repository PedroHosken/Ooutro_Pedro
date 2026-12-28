import { useState } from 'react'
import './App.css'

/*
  COMO EDITAR
  - Links: constantes logo abaixo.
  - Conteudo: array CONTEUDO, uma linha por post. `tema` alimenta os filtros
    sozinho. `capa` fica em /public/capas, proporcao 3:4.
  - Projetos: array PROJETOS. The Oasis abre a pagina /oasis, que tem o
    botao para o jogo (aberto ao publico em 2026-12-28).
  - Contador: Web Analytics da Vercel. `conta` registra um clique que sai do
    site como visita a /clique/<nome>.
  - Unico emoji do site: o da frase de abertura.
*/

const INSTAGRAM = 'https://www.instagram.com/ooutropedro_/'
const INSTAGRAM_DM = 'https://ig.me/m/ooutropedro_'
const TIKTOK = 'https://www.tiktok.com/@ooutropedro'
const YOUTUBE = 'https://www.youtube.com/@ooutropedro'

const PROJETOS = [
  {
    id: 'agente',
    nome: 'Ooutro Agente',
    situacao: 'Grátis, em teste',
    texto: 'Um arquivo que ensina a IA a trabalhar com você, numa pasta do seu computador.',
    imagem: '/projetos/robo.webp',
    acao: 'Abrir',
    link: '/agente/',
  },
  {
    id: 'oasis',
    nome: 'The Oasis',
    situacao: 'Grátis, em teste',
    texto: 'Um jogo de cartas. De dia você monta a fileira, à noite ela luta sozinha contra a de outra pessoa.',
    imagem: '/projetos/oasis-cena.webp',
    logo: '/projetos/oasis-logo.svg',
    acao: 'Abrir',
    link: '/oasis/',
  },
  {
    id: 'jogos',
    nome: 'Jogos do Mestre',
    situacao: 'Grátis',
    texto: 'Quatro jogos de festa num aparelho só, para jogar com a família.',
    imagem: '/projetos/jogos.webp',
    acao: 'Jogar',
    link: '/jogos/',
  },
]

const conta = (nome) => () => window.va?.('pageview', { path: `/clique/${nome}` })

const post = (tema, quadro, titulo, capa, id) => ({
  tema,
  quadro,
  titulo,
  capa: `/capas/${capa}.jpg`,
  link: `https://www.instagram.com/${id}/`,
})

const CONTEUDO = [
  post('Rotina', 'Vlog', 'Casal 20 por BH', 'vlog-casal20', 'reel/DfQRgwjR7Gr'),
  post('Cultura', 'Curadoria do Mestre', 'Curadoria de conteúdos da semana', 'curadoria-semana', 'p/DfKD6z1EaiS'),
  post('Reflexão', 'Indagações do Mestre', 'Vida singleplayer x multiplayer', 'indagacoes-singleplayer', 'reel/DfXSQo4xLrD'),
  post('Corrida', 'Corridinha com o Mestre', 'Trecho do vlog de corridinha', 'corridinha-vlog', 'reel/DfRurFSxXoJ'),
  post('Estilo', 'Traje do Mestre', 'Dia 2 na Suíça', 'traje-suica', 'reel/DasZCO4xcJY'),
  post('Futebol', 'Análise sem clubismo', 'Galo 0x1 Cruzeiro', 'analise-galo-cruzeiro', 'reel/DfHy4c_RF4_'),
  post('Cultura', 'Review', 'Primeira semana de Birkenstock', 'review-birkenstock', 'reel/Dby_pc9R0la'),
  post('Reflexão', 'Indagações do Mestre', 'O jogo da persistência', 'indagacoes-persistencia', 'reel/DepmtgMzalg'),
  post('Corrida', 'Corridinha com o Mestre', '12,5 km de corridinha', 'corridinha-sat', 'reel/DW-ATVdDU66'),
  post('Futebol', 'Pelada com o Mestre', 'Peladinha com os amigos', 'pelada-amigos', 'reel/Dd47JG6t5ry'),
  post('Estilo', 'Traje do Mestre', 'Se arrume com o Mestre', 'traje-se-arrume', 'reel/De0DWfGxWKI'),
  post('Rotina', 'Vlog', 'Vlog matinal na faculdade', 'vlog-faculdade', 'reel/DfpL-55xdun'),
]

const TEMAS = ['Tudo', ...new Set(CONTEUDO.map((c) => c.tema))]

const fora = { target: '_blank', rel: 'noreferrer' }

function Seta() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
    </svg>
  )
}

function Acervo() {
  const [tema, setTema] = useState('Tudo')
  const [ativo, setAtivo] = useState(CONTEUDO[0])
  const itens = CONTEUDO.filter((c) => tema === 'Tudo' || c.tema === tema)

  const filtra = (novo) => {
    setTema(novo)
    setAtivo(CONTEUDO.find((c) => novo === 'Tudo' || c.tema === novo))
  }

  return (
    <>
      <div className="filtros" role="group" aria-label="Filtrar por tema">
        {TEMAS.map((t) => (
          <button key={t} type="button" aria-pressed={t === tema} onClick={() => filtra(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="acervo">
        <ul className="lista">
          {itens.map((c) => (
            <li key={c.link}>
              <a href={c.link} {...fora} onClick={conta('conteudo')} onMouseEnter={() => setAtivo(c)} onFocus={() => setAtivo(c)}>
                <img src={c.capa} alt="" loading="lazy" />
                <strong>{c.titulo}</strong>
                <span>{c.quadro}</span>
                <Seta />
              </a>
            </li>
          ))}
        </ul>
        <div className="espia" aria-hidden="true">
          <img src={ativo.capa} alt="" />
        </div>
      </div>
    </>
  )
}

function App() {
  return (
    <div className="page">
      <header className="topo">
        <a className="marca" href="/">Ooutro Pedro</a>
        <nav aria-label="Seções">
          <a href="#projetos">Projetos</a>
          <a href="#conteudo">Conteúdo</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main>
        <h1 className="frase">Por aqui me chamam de Mestre 🖖🏾</h1>

        <section id="projetos">
          <div className="cabeca">
            <h2>Projetos</h2>
            <p>Fiz porque achei legal e queria fazer.</p>
          </div>
          <div className="projetos">
            {PROJETOS.map((p) => (
              <a key={p.id} className="projeto" href={p.link}>
                <div className={`quadro ${p.id}`}>
                  <img className="cena" src={p.imagem} alt="" />
                  {p.logo && <img className="logo" src={p.logo} alt="" />}
                </div>
                <div className="ficha">
                  <h3>{p.nome}</h3>
                  <span className="situacao">{p.situacao}</span>
                  <p>{p.texto}</p>
                  <span className="abrir">{p.acao}</span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section id="conteudo" className="conteudo">
          <div className="cabeca">
            <h2>Conteúdo</h2>
          </div>
          <Acervo />
        </section>
      </main>

      <footer id="contato" className="contato">
        <p>Quer trocar ideia ou fazer algo junto? Me chama no Direct.</p>
        <ul>
          <li><a href={INSTAGRAM_DM} {...fora} onClick={conta('direct')}>Direct</a></li>
          <li><a href={INSTAGRAM} {...fora} onClick={conta('instagram')}>Instagram</a></li>
          <li><a href={TIKTOK} {...fora} onClick={conta('tiktok')}>TikTok</a></li>
          <li><a href={YOUTUBE} {...fora} onClick={conta('youtube')}>YouTube</a></li>
        </ul>
      </footer>
    </div>
  )
}

export default App
