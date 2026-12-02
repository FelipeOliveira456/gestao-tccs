<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { api } from '../api'
import { carregarDados, dados, extrair, rotaDaApi } from '../dados'
import { entidades } from '../entidades'
import { normalizar } from '../formato'
import Carregando from '../components/Carregando.vue'
import Paginacao from '../components/Paginacao.vue'

const props = defineProps({ entidade: { type: String, required: true } })

const config = computed(() => entidades[props.entidade])
const busca = ref('')
const pagina = ref(1)
const carregando = ref(true)
const erro = ref('')
const resultadoApi = ref(null) // resposta de ?search= quando a API faz a busca

async function iniciar() {
  carregando.value = true
  erro.value = ''
  busca.value = ''
  resultadoApi.value = null
  pagina.value = 1
  try {
    await carregarDados()
  } catch (e) {
    erro.value = e.message
  } finally {
    carregando.value = false
  }
}

// Para alunos e professores a busca é feita pela API (SearchFilter do DRF).
// Para as outras listas não há busca no servidor, então o filtro é local.
let espera
watch(busca, (texto) => {
  pagina.value = 1
  if (!config.value.buscaNaApi) return
  clearTimeout(espera)
  espera = setTimeout(async () => {
    try {
      resultadoApi.value = texto.trim()
        ? extrair(await api.listar(rotaDaApi[props.entidade], { search: texto.trim() }))
        : null
      erro.value = ''
    } catch (e) {
      erro.value = e.message
    }
  }, 300)
})

const linhas = computed(() => {
  if (config.value.buscaNaApi) return resultadoApi.value ?? config.value.lista()
  const termo = normalizar(busca.value)
  if (!termo) return config.value.lista()
  return config.value.lista().filter((item) =>
    config.value.colunas.some((coluna) => normalizar(coluna.valor(item)).includes(termo)),
  )
})

const porPagina = 10
const visiveis = computed(() => linhas.value.slice((pagina.value - 1) * porPagina, pagina.value * porPagina))

onMounted(iniciar)
watch(() => props.entidade, iniciar)
</script>

<template>
  <div>
    <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
      <h1 class="h3 mb-0"><i :class="['bi', config.icone, 'me-2']"></i>{{ config.titulo }}</h1>
      <div class="input-group" style="max-width: 360px">
        <span class="input-group-text"><i class="bi bi-search"></i></span>
        <input v-model="busca" type="search" class="form-control" :placeholder="config.dica" :aria-label="config.dica">
      </div>
    </div>

    <Carregando :carregando="carregando" :erro="erro" @tentar-de-novo="iniciar" />

    <template v-if="!carregando && !erro">
      <div v-if="linhas.length === 0" class="alert alert-secondary">Nada encontrado.</div>
      <div v-else class="table-responsive">
        <table class="table table-hover align-middle">
          <thead>
            <tr><th v-for="coluna in config.colunas" :key="coluna.rotulo">{{ coluna.rotulo }}</th></tr>
          </thead>
          <tbody>
            <tr v-for="item in visiveis" :key="item.id">
              <td v-for="coluna in config.colunas" :key="coluna.rotulo">{{ coluna.valor(item) }}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <Paginacao v-model="pagina" :total="linhas.length" :por-pagina="porPagina" />
    </template>
  </div>
</template>
