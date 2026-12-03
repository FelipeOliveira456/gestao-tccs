<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { api } from '../api'
import { carregarDados, dados, porId, recarregarTccs } from '../dados'
import Carregando from '../components/Carregando.vue'
import StatusSelect from '../components/StatusSelect.vue'

const route = useRoute()
const router = useRouter()
const tcc = ref(null)
const carregando = ref(true)
const erro = ref('')

async function carregar() {
  carregando.value = true
  erro.value = ''
  try {
    await carregarDados()
    tcc.value = await api.buscar('tccs', route.params.id)
  } catch (e) {
    erro.value = e.message
  } finally {
    carregando.value = false
  }
}

const aluno = computed(() => porId.alunos.value[tcc.value?.aluno])
const curso = computed(() => porId.cursos.value[aluno.value?.curso])
function nome(idProfessor) {
  return porId.professores.value[idProfessor]?.nome
}

async function excluir() {
  if (!confirm(`Excluir o TCC "${tcc.value.titulo}"? Esta ação não pode ser desfeita.`)) return
  try {
    await api.excluir('tccs', tcc.value.id)
    await recarregarTccs()
    router.push('/tccs')
  } catch (e) {
    erro.value = e.message
  }
}

onMounted(carregar)
</script>

<template>
  <div>
    <RouterLink to="/tccs" class="text-decoration-none"><i class="bi bi-arrow-left"></i> Voltar para a lista</RouterLink>
    <Carregando :carregando="carregando" :erro="tcc ? '' : erro" @tentar-de-novo="carregar" />

    <template v-if="tcc">
      <div v-if="erro" class="alert alert-danger mt-3" style="white-space: pre-line" role="alert">{{ erro }}</div>
      <div class="d-flex flex-wrap justify-content-between align-items-start gap-2 my-3">
        <div>
          <h1 class="h3 mb-1">{{ tcc.titulo }}</h1>
          <span class="badge text-bg-light border me-1">{{ tcc.tipo_display }}</span>
          <span class="badge text-bg-light border me-1">{{ tcc.idioma_display }}</span>
          <span class="badge text-bg-light border">{{ tcc.semestre_letivo_defesa || 'Semestre indefinido' }}</span>
        </div>
        <div class="d-flex gap-2">
          <RouterLink :to="`/tccs/${tcc.id}/editar`" class="btn btn-outline-primary"><i class="bi bi-pencil me-1"></i>Editar</RouterLink>
          <button class="btn btn-outline-danger" type="button" @click="excluir"><i class="bi bi-trash me-1"></i>Excluir</button>
        </div>
      </div>

      <div class="row g-3">
        <div class="col-12 col-lg-8">
          <div class="card mb-3">
            <div class="card-header">Resumo</div>
            <div class="card-body">
              <p class="resumo-tcc mb-3">{{ tcc.resumo }}</p>
              <div class="small text-body-secondary"><strong>Palavras-chave:</strong> {{ tcc.palavras_chave }}</div>
            </div>
          </div>
          <div class="card">
            <div class="card-header">Arquivo</div>
            <div class="card-body">
              <div v-if="tcc.arquivo" class="d-flex flex-wrap align-items-center gap-2">
                <i class="bi bi-file-earmark-pdf fs-3 text-danger"></i>
                <span class="me-auto text-break">{{ tcc.arquivo.split('/').pop() }}</span>
                <a :href="tcc.arquivo" target="_blank" rel="noopener" class="btn btn-sm btn-outline-secondary"><i class="bi bi-box-arrow-up-right me-1"></i>Abrir</a>
                <a :href="tcc.arquivo" download class="btn btn-sm btn-outline-danger"><i class="bi bi-download me-1"></i>Baixar PDF</a>
              </div>
              <p v-else class="mb-0 text-body-secondary">Este TCC ainda não tem PDF. Use "Editar" para enviar o arquivo.</p>
            </div>
          </div>
        </div>

        <div class="col-12 col-lg-4">
          <div class="card mb-3">
            <div class="card-header">Status</div>
            <div class="card-body">
              <StatusSelect :tcc="tcc" @alterado="tcc = $event" @erro="erro = $event" />
              <div class="form-text">A mudança é salva na hora.</div>
            </div>
          </div>
          <div class="card">
            <div class="card-header">Pessoas</div>
            <ul class="list-group list-group-flush">
              <li class="list-group-item"><div class="small text-body-secondary">Aluno</div>{{ aluno?.nome }} <span class="text-body-secondary">({{ aluno?.matricula }})</span><div class="small">{{ curso?.nome }}</div></li>
              <li class="list-group-item"><div class="small text-body-secondary">Orientador</div>{{ nome(tcc.orientador) }}</li>
              <li v-if="tcc.coorientador" class="list-group-item"><div class="small text-body-secondary">Coorientador</div>{{ nome(tcc.coorientador) }}</li>
              <li class="list-group-item"><div class="small text-body-secondary">Presidente da banca</div>{{ nome(tcc.presidente) }}</li>
              <li class="list-group-item"><div class="small text-body-secondary">Primeiro membro</div>{{ nome(tcc.primeiro_membro) }}</li>
              <li class="list-group-item"><div class="small text-body-secondary">Segundo membro</div>{{ nome(tcc.segundo_membro) }}</li>
            </ul>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
