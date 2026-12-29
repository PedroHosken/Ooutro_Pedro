/*
  Le a lista publica do canal no YouTube e devolve os videos longos, do mais
  novo para o mais antigo (Shorts ficam de fora). Roda na Vercel em
  /api/videos e, no Mac, pelo vite.config.js. Nao usa chave nem senha.
  Se falhar, o site mostra a lista salva em src/videos.json.
*/
const CANAL = 'UCR4UdlWzpoVgLUwuNLkjzMw'

const limpa = (t) =>
  t
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&amp;/g, '&')

export function leFeed(xml) {
  return xml
    .split('<entry>')
    .slice(1)
    .filter((e) => !e.includes('youtube.com/shorts/'))
    .map((e) => ({
      id: e.match(/<yt:videoId>([\w-]{11})<\/yt:videoId>/)?.[1],
      titulo: limpa(e.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''),
      data: e.match(/<published>([^<]+)<\/published>/)?.[1],
    }))
    .filter((v) => v.id && v.titulo && v.data)
    .sort((a, b) => new Date(b.data) - new Date(a.data))
}

// A lista do canal nao traz a duracao. Tenta na pagina do video; sem ela, o site so nao mostra.
async function minutos(id) {
  try {
    const r = await fetch(`https://www.youtube.com/watch?v=${id}`, { signal: AbortSignal.timeout(3000) })
    const s = Number((await r.text()).match(/"lengthSeconds":"(\d+)"/)?.[1])
    return s >= 60 ? Math.floor(s / 60) : undefined
  } catch {
    return undefined
  }
}

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  try {
    const r = await fetch(`https://www.youtube.com/feeds/videos.xml?channel_id=${CANAL}`, { signal: AbortSignal.timeout(5000) })
    if (!r.ok) throw new Error(`YouTube respondeu ${r.status}`)
    const videos = leFeed(await r.text()).slice(0, 4)
    if (!videos.length) throw new Error('lista vazia')
    const tempos = await Promise.all(videos.map((v) => minutos(v.id)))
    videos.forEach((v, i) => (v.minutos = tempos[i]))
    // guardado por 30 min na Vercel; depois disso atualiza em segundo plano
    res.setHeader('Cache-Control', 'public, s-maxage=1800, stale-while-revalidate=86400')
    res.statusCode = 200
    res.end(JSON.stringify(videos))
  } catch (erro) {
    res.setHeader('Cache-Control', 'no-store')
    res.statusCode = 502
    res.end(JSON.stringify({ erro: String(erro.message) }))
  }
}
