import { useEffect, useState } from 'react'
import SALVOS from './videos.json'
import './App.css'

/*
  COMO EDITAR
  - Links: constantes logo abaixo.
  - YouTube: o site le o canal sozinho (api/videos.js). `src/videos.json` e a
    lista de reserva, usada se a leitura falhar.
  - Curtos: array CONTEUDO, uma linha por post. `tema` alimenta os filtros
    sozinho. `capa` fica em /public/capas, proporcao 3:4.
  - Projetos: array PROJETOS. The Oasis abre a pagina /oasis, que tem o
    botao para o jogo (aberto ao publico em 2026-12-28).
  - Contador: Web Analytics da Vercel. `conta` registra um clique como visita
    a /clique/<nome>. A lista dos nomes esta no PROJETO.md.
  - Unico emoji do site: o da frase de abertura.
*/

const INSTAGRAM = 'https://www.instagram.com/ooutropedro_/'
const INSTAGRAM_DM = 'https://ig.me/m/ooutropedro_'
const TIKTOK = 'https://www.tiktok.com/@ooutropedro'
const YOUTUBE = 'https://www.youtube.com/@ooutropedro'

const PLAYLISTS = [
  { nome: 'Vlog', id: 'PLZVSi7S8dgcc' },
  { nome: 'Indagações do Mestre', id: 'PLX10hjojr8ac' },
  { nome: 'Curadoria do Mestre', id: 'PLifk6ODQW1xIbuOM28fLEf9BOGrPjS93D' },
]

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

// 'Indagações do Mestre' vira 'indagacoes-do-mestre'
const apelido = (texto) =>
  texto.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const post = (tema, quadro, titulo, capa, id) => ({
  tema,
  quadro,
  titulo,
  apelido: capa,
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

// Junta o que veio do canal com a lista de reserva, sem repetir, e fica com os 4 mais novos.
function junta(novos) {
  const porId = new Map(SALVOS.map((v) => [v.id, v]))
  for (const v of novos) porId.set(v.id, { ...v, minutos: v.minutos ?? porId.get(v.id)?.minutos })
  return [...porId.values()].sort((a, b) => new Date(b.data) - new Date(a.data)).slice(0, 4)
}

function useVideos() {
  const [videos, setVideos] = useState(null)
  useEffect(() => {
    const controle = new AbortController()
    // sem resposta em 2,5 s, mostra a reserva
    const prazo = setTimeout(() => setVideos((v) => v ?? SALVOS), 2500)
    fetch('/api/videos', { signal: controle.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((lista) => setVideos(junta(lista)))
      .catch(() => !controle.signal.aborted && setVideos((v) => v ?? SALVOS))
    return () => {
      clearTimeout(prazo)
      controle.abort()
    }
  }, [])
  return videos
}

const dia = new Intl.DateTimeFormat('pt-BR', { day: 'numeric', month: 'long', timeZone: 'America/Sao_Paulo' })

const detalhe = (v) => [dia.format(new Date(v.data)), v.minutos && `${v.minutos} min`].filter(Boolean).join(' · ')

function Capa({ video }) {
  return (
    <span className="capa">
      {video && (
        <img
          src={`https://i.ytimg.com/vi/${video.id}/maxresdefault.jpg`}
          alt=""
          onError={(e) => {
            const reserva = `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`
            if (e.currentTarget.src !== reserva) e.currentTarget.src = reserva
          }}
        />
      )}
    </span>
  )
}

function Canal() {
  const videos = useVideos()
  const [ultimo, ...outros] = videos ?? [null, null, null, null]
  const assiste = (v) => `https://www.youtube.com/watch?v=${v.id}`

  return (
    <div aria-busy={!videos}>
      <div className="ultimo">
        {ultimo ? (
          <a className="tela" href={assiste(ultimo)} {...fora} onClick={conta(`youtube-ultimo/${apelido(ultimo.titulo)}`)} tabIndex={-1} aria-hidden="true">
            <Capa video={ultimo} />
          </a>
        ) : (
          <Capa />
        )}
        <div className="sobre">
          <p className="detalhe">{ultimo ? `Último vídeo · ${detalhe(ultimo)}` : 'Último vídeo'}</p>
          <h3>{ultimo?.titulo}</h3>
          <div className="acoes">
            <a className="assistir" href={ultimo ? assiste(ultimo) : YOUTUBE} {...fora} onClick={conta(ultimo ? `youtube-ultimo/${apelido(ultimo.titulo)}` : 'youtube-canal')}>
              <svg width="12" height="14" viewBox="0 0 12 14" fill="currentColor" aria-hidden="true">
                <path d="M0 1.2v11.6a1 1 0 0 0 1.5.87l10-5.8a1 1 0 0 0 0-1.74l-10-5.8A1 1 0 0 0 0 1.2z" />
              </svg>
              Assistir
            </a>
            <a className="inscrever" href={`${YOUTUBE}?sub_confirmation=1`} {...fora} onClick={conta('youtube-inscrever')}>
              Inscrever-se
            </a>
          </div>
        </div>
      </div>
      <ul className="anteriores">
        {outros.map((v, i) => (
          <li key={v?.id ?? i}>
            {v ? (
              <a href={assiste(v)} {...fora} onClick={conta(`youtube-video/${apelido(v.titulo)}`)}>
                <Capa video={v} />
                <strong>{v.titulo}</strong>
                <span className="detalhe">{detalhe(v)}</span>
              </a>
            ) : (
              <Capa />
            )}
          </li>
        ))}
      </ul>
      <ul className="playlists" aria-label="Playlists">
        {PLAYLISTS.map((p) => (
          <li key={p.id}>
            <a href={`https://www.youtube.com/playlist?list=${p.id}`} {...fora} onClick={conta(`youtube-playlist/${apelido(p.nome)}`)}>
              {p.nome}
              <Seta />
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Acervo() {
  const [tema, setTema] = useState('Tudo')
  const [ativo, setAtivo] = useState(CONTEUDO[0])
  const itens = CONTEUDO.filter((c) => tema === 'Tudo' || c.tema === tema)

  const filtra = (novo) => {
    conta(`filtro/${apelido(novo)}`)()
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
              <a href={c.link} {...fora} onClick={conta(`curto/${c.apelido}`)} onMouseEnter={() => setAtivo(c)} onFocus={() => setAtivo(c)}>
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
          <a href="#youtube" onClick={conta('menu/youtube')}>YouTube</a>
          <a href="#projetos" onClick={conta('menu/projetos')}>Projetos</a>
          <a href="#curtos" onClick={conta('menu/curtos')}>Curtos</a>
          <a className="so-largo" href="#contato" onClick={conta('menu/contato')}>Contato</a>
        </nav>
      </header>

      <main>
        <h1 className="frase">Por aqui me chamam de Mestre 🖖🏾</h1>

        <section id="youtube">
          <div className="cabeca">
            <h2>YouTube</h2>
            <a className="canal" href={YOUTUBE} {...fora} onClick={conta('youtube-canal')}>Ver o canal</a>
          </div>
          <Canal />
        </section>

        <section id="projetos" className="seguinte">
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

        <section id="curtos" className="seguinte">
          <div className="cabeca">
            <h2>Curtos</h2>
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
