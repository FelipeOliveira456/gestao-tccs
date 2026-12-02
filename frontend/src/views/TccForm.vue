<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { RouterLink, useRoute, useRouter } from 'vue-router'
import { api } from '../api'
import { carregarDados, dados, recarregarTccs } from '../dados'
import { IDIOMAS, SEMESTRES, STATUS, TIPOS } from '../formato'
import Carregando from '../components/Carregando.vue'

const route = useRoute()
const router = useRouter()
const id = route.params.id
const editando = Boolean(id)

const TAMANHO_MAXIMO_MB = 20

const form = reactive({
  titulo: '', resumo: '', palavras_chave: '', tipo: '', idioma: 'PT',
  aluno: '', orientador: '', coorientador: '',
  presidente: '', primeiro_membro: '', segundo_membro: '',
  semestre_letivo_defesa: '', status: '0',
})
const arquivo = ref(null)
const arquivoAtual = ref('')
const erroArquivo = ref('')
const carregando = ref(true)
const salvando = ref(false)
const erro = ref('')
const falhou = ref(false)

async function iniciar() {
  carregando.value = true
  erro.value = ''
  falhou.value = false
  try {
    await carregarDados()
    if (editando) {
      const tcc = await api.buscar('tccs', id)
      Object.keys(form).forEach((campo) => {
        form[campo] = tcc[campo] === null ? '' : String(tcc[campo])
      })
      arquivoAtual.value = tcc.arquivo || ''
    }
  } catch (e) {
    erro.value = e.message
    falhou.value = true
  } finally {
    carregando.value = false
  }
}

function tamanhoLegivel(bytes) {
  return bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / 1024 / 1024).toFixed(1)} MB`
}

function escolherArquivo(evento) {
  const escolhido = evento.target.files[0]
  erroArquivo.value = ''
  arquivo.value = null
  if (!escolhido) return
  const ehPdf = escolhido.type === 'application/pdf' || escolhido.name.toLowerCase().endsWith('.pdf')
  if (!ehPdf) {
    erroArquivo.value = 'O arquivo precisa ser um PDF.'
    evento.target.value = ''
    return
  }
  if (escolhido.size > TAMANHO_MAXIMO_MB * 1024 * 1024) {
    erroArquivo.value = `O PDF passa de ${TAMANHO_MAXIMO_MB} MB.`
    evento.target.value = ''
    return
  }
  arquivo.value = escolhido
}

const professores = computed(() => [...dados.professores].sort((a, b) => a.nome.localeCompare(b.nome)))
const alunos = computed(() => [...dados.alunos].sort((a, b) => a.nome.localeCompare(b.nome)))

async function salvar() {
  erro.value = ''
  if (erroArquivo.value) return
  salvando.value = true
  // Upload de arquivo exige multipart/form-data, então os campos vão num FormData.
  const corpo = new FormData()
  Object.entries(form).forEach(([campo, valor]) => corpo.append(campo, valor))
  if (arquivo.value) corpo.append('arquivo', arquivo.value)
  try {
    const salvo = editando ? await api.atualizar('tccs', id, corpo) : await api.criar('tccs', corpo)
    await recarregarTccs()
    router.push(`/tccs/${salvo.id}`)
  } catch (e) {
    erro.value = e.message
    window.scrollTo({ top: 0, behavior: 'smooth' })
  } finally {
    salvando.value = false
  }
}

onMounted(iniciar)
</script>

<template>
  <div>
    <h1 class="h3 mb-3"><i class="bi bi-journal-plus me-2"></i>{{ editando ? 'Editar TCC' : 'Cadastrar TCC' }}</h1>
    <Carregando :carregando="carregando" :erro="falhou ? erro : ''" @tentar-de-novo="iniciar" />

    <form v-if="!carregando && !falhou" class="needs-validation" @submit.prevent="salvar">
      <div v-if="erro" class="alert alert-danger" style="white-space: pre-line" role="alert">{{ erro }}</div>

      <div class="card mb-3">
        <div class="card-header">Trabalho</div>
        <div class="card-body row g-3">
          <div class="col-12">
            <label class="form-label" for="titulo">Título</label>
            <input id="titulo" v-model="form.titulo" class="form-control" maxlength="255" required>
          </div>
          <div class="col-12">
            <label class="form-label" for="resumo">Resumo</label>
            <textarea id="resumo" v-model="form.resumo" class="form-control" rows="5" required></textarea>
          </div>
          <div class="col-12 col-md-6">
            <label class="form-label" for="palavras">Palavras-chave</label>
            <input id="palavras" v-model="form.palavras_chave" class="form-control" maxlength="255" placeholder="separadas por vírgula" required>
          </div>
          <div class="col-6 col-md-3">
            <label class="form-label" for="tipo">Tipo</label>
            <select id="tipo" v-model="form.tipo" class="form-select" required>
              <option value="" disabled>Escolha...</option>
              <option v-for="(nome, codigo) in TIPOS" :key="codigo" :value="codigo">{{ nome }}</option>
            </select>
          </div>
          <div class="col-6 col-md-3">
            <label class="form-label" for="idioma">Idioma</label>
            <select id="idioma" v-model="form.idioma" class="form-select" required>
              <option v-for="(nome, codigo) in IDIOMAS" :key="codigo" :value="codigo">{{ nome }}</option>
            </select>
          </div>
          <div class="col-6 col-md-3">
            <label class="form-label" for="semestre">Semestre da defesa</label>
            <select id="semestre" v-model="form.semestre_letivo_defesa" class="form-select">
              <option value="">Ainda não definido</option>
              <option v-for="s in SEMESTRES" :key="s" :value="s">{{ s }}</option>
            </select>
          </div>
          <div class="col-6 col-md-3">
            <label class="form-label" for="status">Status</label>
            <select id="status" v-model="form.status" class="form-select" required>
              <option v-for="(info, codigo) in STATUS" :key="codigo" :value="String(codigo)">{{ info.nome }}</option>
            </select>
          </div>
        </div>
      </div>

      <div class="card mb-3">
        <div class="card-header">Pessoas</div>
        <div class="card-body row g-3">
          <div class="col-12 col-md-6">
            <label class="form-label" for="aluno">Aluno</label>
            <select id="aluno" v-model="form.aluno" class="form-select" required>
              <option value="" disabled>Escolha...</option>
              <option v-for="a in alunos" :key="a.id" :value="String(a.id)">{{ a.nome }} ({{ a.matricula }})</option>
            </select>
          </div>
          <div class="col-12 col-md-6">
            <label class="form-label" for="orientador">Orientador</label>
            <select id="orientador" v-model="form.orientador" class="form-select" required>
              <option value="" disabled>Escolha...</option>
              <option v-for="p in professores" :key="p.id" :value="String(p.id)">{{ p.nome }}</option>
            </select>
          </div>
          <div class="col-12 col-md-6">
            <label class="form-label" for="coorientador">Coorientador <span class="text-body-secondary">(opcional)</span></label>
            <select id="coorientador" v-model="form.coorientador" class="form-select">
              <option value="">Sem coorientador</option>
              <option v-for="p in professores" :key="p.id" :value="String(p.id)">{{ p.nome }}</option>
            </select>
          </div>
        </div>
      </div>

      <div class="card mb-3">
        <div class="card-header">Banca</div>
        <div class="card-body row g-3">
          <div class="col-12 col-md-4">
            <label class="form-label" for="presidente">Presidente</label>
            <select id="presidente" v-model="form.presidente" class="form-select" required>
              <option value="" disabled>Escolha...</option>
              <option v-for="p in professores" :key="p.id" :value="String(p.id)">{{ p.nome }}</option>
            </select>
          </div>
          <div class="col-12 col-md-4">
            <label class="form-label" for="membro1">Primeiro membro</label>
            <select id="membro1" v-model="form.primeiro_membro" class="form-select" required>
              <option value="" disabled>Escolha...</option>
              <option v-for="p in professores" :key="p.id" :value="String(p.id)">{{ p.nome }}</option>
            </select>
          </div>
          <div class="col-12 col-md-4">
            <label class="form-label" for="membro2">Segundo membro</label>
            <select id="membro2" v-model="form.segundo_membro" class="form-select" required>
              <option value="" disabled>Escolha...</option>
              <option v-for="p in professores" :key="p.id" :value="String(p.id)">{{ p.nome }}</option>
            </select>
          </div>
        </div>
      </div>

      <div class="card mb-3">
        <div class="card-header">Arquivo</div>
        <div class="card-body">
          <label class="form-label" for="arquivo">PDF do trabalho <span class="text-body-secondary">(até {{ TAMANHO_MAXIMO_MB }} MB)</span></label>
          <input id="arquivo" type="file" accept="application/pdf,.pdf" class="form-control" :class="{ 'is-invalid': erroArquivo }" @change="escolherArquivo">
          <div v-if="erroArquivo" class="invalid-feedback">{{ erroArquivo }}</div>
          <div v-if="arquivo" class="form-text"><i class="bi bi-file-earmark-pdf"></i> {{ arquivo.name }} ({{ tamanhoLegivel(arquivo.size) }})</div>
          <div v-else-if="arquivoAtual" class="form-text">
            Arquivo atual: <a :href="arquivoAtual" target="_blank" rel="noopener">abrir PDF</a>. Escolha outro só se quiser trocar.
          </div>
        </div>
      </div>

      <div class="d-flex gap-2">
        <button class="btn btn-primary" type="submit" :disabled="salvando">
          <span v-if="salvando" class="spinner-border spinner-border-sm me-1"></span>
          {{ editando ? 'Salvar alterações' : 'Cadastrar TCC' }}
        </button>
        <RouterLink class="btn btn-outline-secondary" to="/tccs">Cancelar</RouterLink>
      </div>
    </form>
  </div>
</template>
