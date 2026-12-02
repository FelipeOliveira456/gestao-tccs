<script setup>
import { computed, onMounted, ref } from 'vue'
import { api } from '../api'
import Carregando from '../components/Carregando.vue'
import Grafico from '../components/Grafico.vue'

const estatisticas = ref(null)
const carregando = ref(true)
const erro = ref('')

async function carregar() {
  carregando.value = true
  erro.value = ''
  try {
    estatisticas.value = await api.listar('tccs/estatisticas')
  } catch (e) {
    erro.value = e.message
  } finally {
    carregando.value = false
  }
}

const numeros = computed(() => {
  const e = estatisticas.value
  if (!e) return []
  return [
    { rotulo: 'Total de TCCs', valor: e.total_geral, icone: 'bi-journal-text', cor: 'text-primary' },
    { rotulo: 'Aprovados', valor: e.por_status['Aprovado'] ?? 0, icone: 'bi-check-circle', cor: 'text-success' },
    { rotulo: 'Enviados', valor: e.por_status['Enviado'] ?? 0, icone: 'bi-send', cor: 'text-info' },
    { rotulo: 'Em elaboração', valor: e.por_status['Em Elaboração'] ?? 0, icone: 'bi-pencil-square', cor: 'text-secondary' },
    { rotulo: 'Reprovados', valor: e.por_status['Reprovado'] ?? 0, icone: 'bi-x-circle', cor: 'text-danger' },
  ]
})

// Ordena por quantidade, do maior para o menor, e limita nas listas longas.
function topo(objeto, limite = 8) {
  return Object.fromEntries(Object.entries(objeto).sort((a, b) => b[1] - a[1]).slice(0, limite))
}

const graficos = computed(() => {
  const e = estatisticas.value
  if (!e) return []
  return [
    { titulo: 'TCCs por status', tipo: 'doughnut', dados: e.por_status },
    { titulo: 'TCCs por tipo', tipo: 'pie', dados: e.por_tipo },
    { titulo: 'TCCs por semestre de defesa', tipo: 'bar', dados: e.por_semestre },
    { titulo: 'TCCs por idioma', tipo: 'doughnut', dados: e.por_idioma },
    { titulo: 'Orientadores com mais TCCs', tipo: 'bar', horizontal: true, dados: topo(e.por_orientador) },
    { titulo: 'TCCs por curso', tipo: 'bar', horizontal: true, dados: topo(e.por_curso) },
    { titulo: 'TCCs por departamento', tipo: 'bar', horizontal: true, dados: topo(e.por_departamento) },
    { titulo: 'TCCs por unidade acadêmica', tipo: 'bar', horizontal: true, dados: topo(e.por_unidade_academica) },
  ].filter((g) => Object.keys(g.dados).length > 0)
})

onMounted(carregar)
</script>

<template>
  <div>
    <h1 class="h3 mb-3"><i class="bi bi-bar-chart-line me-2"></i>Dashboard</h1>
    <Carregando :carregando="carregando" :erro="erro" @tentar-de-novo="carregar" />

    <template v-if="estatisticas">
      <div class="row g-3 mb-4">
        <div v-for="n in numeros" :key="n.rotulo" class="col-6 col-md">
          <div class="card cartao-numero h-100">
            <div class="card-body">
              <i :class="['bi', n.icone, n.cor, 'fs-4']"></i>
              <div class="valor">{{ n.valor }}</div>
              <div class="text-body-secondary small">{{ n.rotulo }}</div>
            </div>
          </div>
        </div>
      </div>

      <div v-if="graficos.length === 0" class="alert alert-secondary">Ainda não há TCCs cadastrados.</div>
      <div class="row g-3">
        <div v-for="g in graficos" :key="g.titulo" class="col-12 col-lg-6">
          <div class="card h-100">
            <div class="card-header">{{ g.titulo }}</div>
            <div class="card-body"><Grafico :tipo="g.tipo" :dados="g.dados" :horizontal="g.horizontal" /></div>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>
