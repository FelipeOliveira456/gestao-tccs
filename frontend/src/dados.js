import { computed, reactive } from 'vue'
import { api } from './api'

// Guarda as listas de apoio (cursos, professores...) para trocar o id pelo nome nas telas.
const estado = reactive({
  unidades: [],
  departamentos: [],
  cursos: [],
  alunos: [],
  professores: [],
  tccs: [],
  carregado: false,
})

const rotas = {
  unidades: 'unidades-academicas',
  departamentos: 'departamentos',
  cursos: 'cursos',
  alunos: 'alunos',
  professores: 'professores',
  tccs: 'tccs',
}

// A API pode devolver uma lista simples ou { results: [...] }.
function extrair(resposta) {
  return Array.isArray(resposta) ? resposta : resposta.results ?? []
}

export async function carregarDados(forcar = false) {
  if (estado.carregado && !forcar) return
  const chaves = Object.keys(rotas)
  const respostas = await Promise.all(chaves.map((chave) => api.listar(rotas[chave])))
  chaves.forEach((chave, i) => {
    estado[chave] = extrair(respostas[i])
  })
  estado.carregado = true
}

export async function recarregarTccs() {
  estado.tccs = extrair(await api.listar('tccs'))
}

function indexar(lista) {
  return Object.fromEntries(lista.map((item) => [item.id, item]))
}

export const dados = estado
export const porId = {
  unidades: computed(() => indexar(estado.unidades)),
  departamentos: computed(() => indexar(estado.departamentos)),
  cursos: computed(() => indexar(estado.cursos)),
  alunos: computed(() => indexar(estado.alunos)),
  professores: computed(() => indexar(estado.professores)),
}

export const rotaDaApi = rotas
export { extrair }
