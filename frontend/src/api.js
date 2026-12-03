// Cliente da API REST (Django REST Framework).
// VITE_API_URL é opcional: sem ele, usa o proxy do Vite (/api).
const BASE = (import.meta.env.VITE_API_URL || '') + '/api'

function montarUrl(caminho, params) {
  const url = `${BASE}/${caminho}/`
  if (!params) return url
  const consulta = new URLSearchParams()
  Object.entries(params).forEach(([chave, valor]) => {
    if (valor !== undefined && valor !== null && valor !== '') consulta.set(chave, valor)
  })
  const texto = consulta.toString()
  return texto ? `${url}?${texto}` : url
}

// O DRF devolve erros como { campo: ["mensagem"] }. Aqui vira um texto só.
function textoDoErro(dados, status) {
  if (dados && typeof dados === 'object') {
    const linhas = Object.entries(dados).map(([campo, msgs]) => {
      const texto = Array.isArray(msgs) ? msgs.join(' ') : String(msgs)
      return campo === 'detail' || campo === 'non_field_errors' ? texto : `${campo}: ${texto}`
    })
    if (linhas.length) return linhas.join('\n')
  }
  return status >= 500 ? 'Erro no servidor. Tente novamente.' : 'Não foi possível concluir a operação.'
}

export async function requisitar(caminho, { method = 'GET', body, params } = {}) {
  const opcoes = { method, headers: {} }
  if (body instanceof FormData) {
    opcoes.body = body // o navegador define o multipart sozinho
  } else if (body !== undefined) {
    opcoes.headers['Content-Type'] = 'application/json'
    opcoes.body = JSON.stringify(body)
  }

  let resposta
  try {
    resposta = await fetch(montarUrl(caminho, params), opcoes)
  } catch {
    throw new Error('Não foi possível falar com a API. Confira se o Django está rodando na porta 8000.')
  }
  if (resposta.status === 204) return null
  const dados = await resposta.json().catch(() => ({}))
  if (!resposta.ok) throw new Error(textoDoErro(dados, resposta.status))
  return dados
}

export const api = {
  listar: (caminho, params) => requisitar(caminho, { params }),
  buscar: (caminho, id) => requisitar(`${caminho}/${id}`),
  criar: (caminho, body) => requisitar(caminho, { method: 'POST', body }),
  atualizar: (caminho, id, body) => requisitar(`${caminho}/${id}`, { method: 'PATCH', body }),
  excluir: (caminho, id) => requisitar(`${caminho}/${id}`, { method: 'DELETE' }),
}
