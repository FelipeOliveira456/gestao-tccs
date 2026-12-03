<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { RouterLink } from 'vue-router'
import { api } from '../api'
import { carregarDados, dados, extrair, porId, recarregarTccs } from '../dados'
import { SEMESTRES, STATUS, TIPOS } from '../formato'
import Carregando from '../components/Carregando.vue'
import Paginacao from '../components/Paginacao.vue'
import StatusSelect from '../components/StatusSelect.vue'

const busca = ref('')
const filtroStatus = ref('')
const filtroTipo = ref('')
const filtroSemestre = ref('')
const filtroCurso = ref('')
const pagina = ref(1)
const carregando = ref(true)
const erro = ref('')
const aviso = ref('')
const resultadoBusca = ref(null) // resposta de /tccs/?search=

async function iniciar() {
  carregando.value = true
  erro.value = ''
  try {
    await carregarDados()
  } catch (e) {
    erro.value = e.message
  } finally {
    carregando.value = false
  }
}

// A busca por título e resumo é feita pela API (?search=).
let espera
watch(busca, (texto) => {
  pagina.value = 1
  clearTimeout(espera)
  espera = setTimeout(async () => {
    try {
      resultadoBusca.value = texto.trim() ? extrair(await api.listar('tccs', { search: texto.trim() })) : null
    } catch (e) {
      erro.value = e.message
    }
  }, 300)
})
watch([filtroStatus, filtroTipo, filtroSemestre, filtroCurso], () => { pagina.value = 1 })

// Mantém o resultado da busca em dia quando o status muda.
const base = computed(() => {
  if (resultadoBusca.value === null) return dados.tccs
  const ids = new Set(resultadoBusca.value.map((t) => t.id))
  return dados.tccs.filter((t) => ids.has(t.id))
})

const linhas = computed(() =>
  base.value.filter((t) =>
    (!filtroStatus.value || t.status === filtroStatus.value) &&
    (!filtroTipo.value || t.tipo === filtroTipo.value) &&
    (!filtroSemestre.value || t.semestre_letivo_defesa === filtroSemestre.value) &&
    (!filtroCurso.value || porId.alunos.value[t.aluno]?.curso === Number(filtroCurso.value)),
  ),
)

const porPagina = 8
const visiveis = computed(() => linhas.value.slice((pagina.value - 1) * porPagina, pagina.value * porPagina))
const temFiltro = computed(() => busca.value || filtroStatus.value || filtroTipo.value || filtroSemestre.value || filtroCurso.value)

function limpar() {
  busca.value = ''
  filtroStatus.value = ''
  filtroTipo.value = ''
  filtroSemestre.value = ''
  filtroCurso.value = ''
}

async function excluir(tcc) {
  if (!confirm(`Excluir o TCC "${tcc.titulo}"? Esta ação não pode ser desfeita.`)) return
  try {
    await api.excluir('tccs', tcc.id)
    await recarregarTccs()
    resultadoBusca.value = null
    busca.value = ''
    aviso.value = 'TCC excluído.'
  } catch (e) {
    erro.value = e.message
  }
}

onMounted(iniciar)
</script>

<template>
  <div>
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <h1 class="h3 mb-0"><i class="bi bi-journal-text me-2"></i>TCCs</h1>
      <RouterLink class="btn btn-primary" to="/tccs/novo"><i class="bi bi-plus-lg me-1"></i>Cadastrar TCC</RouterLink>
    </div>

    <div v-if="aviso" class="alert alert-success alert-dismissible" role="status">
      {{ aviso }}
      <button type="button" class="btn-close" aria-label="Fechar" @click="aviso = ''"></button>
    </div>

    <Carregando :carregando="carregando" :erro="erro" @tentar-de-novo="iniciar" />

    <template v-if="!carregando && !erro">
      <div class="card card-body mb-3">
        <div class="row g-2">
          <div class="col-12 col-lg-4">
            <div class="input-group">
              <span class="input-group-text"><i class="bi bi-search"></i></span>
              <input v-model="busca" type="search" class="form-control" placeholder="Buscar por título ou resumo" aria-label="Buscar TCC">
            </div>
          </div>
          <div class="col-6 col-lg-2">
            <select v-model="filtroStatus" class="form-select" aria-label="Filtrar por status">
              <option value="">Status</option>
              <option v-for="(info, codigo) in STATUS" :key="codigo" :value="String(codigo)">{{ info.nome }}</option>
            </select>
          </div>
          <div class="col-6 col-lg-2">
            <select v-model="filtroTipo" class="form-select" aria-label="Filtrar por tipo">
              <option value="">Tipo</option>
              <option v-for="(nome, codigo) in TIPOS" :key="codigo" :value="codigo">{{ nome }}</option>
            </select>
          </div>
          <div class="col-6 col-lg-2">
            <select v-model="filtroSemestre" class="form-select" aria-label="Filtrar por semestre">
              <option value="">Semestre</option>
              <option v-for="s in SEMESTRES" :key="s" :value="s">{{ s }}</option>
            </select>
          </div>
          <div class="col-6 col-lg-2">
            <select v-model="filtroCurso" class="form-select" aria-label="Filtrar por curso">
              <option value="">Curso</option>
              <option v-for="c in dados.cursos" :key="c.id" :value="c.id">{{ c.sigla }}</option>
            </select>
          </div>
        </div>
        <div v-if="temFiltro" class="mt-2">
          <button class="btn btn-sm btn-link p-0" type="button" @click="limpar">Limpar busca e filtros</button>
        </div>
      </div>

      <div v-if="linhas.length === 0" class="alert alert-secondary">Nenhum TCC encontrado.</div>
      <div v-else class="table-responsive d-none d-md-block">
        <table class="table table-hover align-middle">
          <thead>
            <tr>
              <th>Título</th><th>Aluno</th><th>Orientador</th><th>Tipo</th><th>Semestre</th>
              <th>Status</th><th>PDF</th><th class="text-end">Ações</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="t in visiveis" :key="t.id">
              <td class="titulo-tcc">
                <RouterLink :to="`/tccs/${t.id}`" class="fw-semibold text-decoration-none">{{ t.titulo }}</RouterLink>
                <div class="small text-body-secondary">{{ t.idioma_display }}</div>
              </td>
              <td>{{ porId.alunos.value[t.aluno]?.nome }}</td>
              <td>{{ porId.professores.value[t.orientador]?.nome }}</td>
              <td>{{ t.tipo_display }}</td>
              <td>{{ t.semestre_letivo_defesa || '-' }}</td>
              <td><StatusSelect :tcc="t" @erro="erro = $event" /></td>
              <td>
                <a v-if="t.arquivo" :href="t.arquivo" target="_blank" rel="noopener" class="btn btn-sm btn-outline-danger">
                  <i class="bi bi-file-earmark-pdf"></i> PDF
                </a>
                <span v-else class="text-body-secondary small">sem arquivo</span>
              </td>
              <td class="text-end text-nowrap">
                <RouterLink :to="`/tccs/${t.id}`" class="btn btn-sm btn-outline-secondary me-1" title="Ver detalhes"><i class="bi bi-eye"></i></RouterLink>
                <RouterLink :to="`/tccs/${t.id}/editar`" class="btn btn-sm btn-outline-primary me-1" title="Editar"><i class="bi bi-pencil"></i></RouterLink>
                <button class="btn btn-sm btn-outline-danger" type="button" title="Excluir" @click="excluir(t)"><i class="bi bi-trash"></i></button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div v-if="linhas.length > 0" class="d-md-none">
        <div v-for="t in visiveis" :key="t.id" class="card mb-3">
          <div class="card-body">
            <RouterLink :to="`/tccs/${t.id}`" class="fw-semibold text-decoration-none">{{ t.titulo }}</RouterLink>
            <div class="small text-body-secondary mb-2">
              {{ t.tipo_display }} · {{ t.idioma_display }} · {{ t.semestre_letivo_defesa || 'sem semestre' }}
            </div>
            <div class="small"><i class="bi bi-person me-1"></i>{{ porId.alunos.value[t.aluno]?.nome }}</div>
            <div class="small mb-3"><i class="bi bi-person-workspace me-1"></i>{{ porId.professores.value[t.orientador]?.nome }}</div>
            <StatusSelect :tcc="t" class="mb-3 d-block" @erro="erro = $event" />
            <div class="d-flex gap-2">
              <a v-if="t.arquivo" :href="t.arquivo" target="_blank" rel="noopener" class="btn btn-sm btn-outline-danger"><i class="bi bi-file-earmark-pdf"></i> PDF</a>
              <span v-else class="text-body-secondary small align-self-center">sem arquivo</span>
              <RouterLink :to="`/tccs/${t.id}/editar`" class="btn btn-sm btn-outline-primary ms-auto"><i class="bi bi-pencil"></i></RouterLink>
              <button class="btn btn-sm btn-outline-danger" type="button" @click="excluir(t)"><i class="bi bi-trash"></i></button>
            </div>
          </div>
        </div>
      </div>
      <Paginacao v-model="pagina" :total="linhas.length" :por-pagina="porPagina" />
    </template>
  </div>
</template>
