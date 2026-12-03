<script setup>
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { Chart, registerables } from 'chart.js'
import { tema } from '../tema'

Chart.register(...registerables)

const props = defineProps({
  tipo: { type: String, default: 'bar' }, // bar, doughnut, pie
  dados: { type: Object, required: true }, // { rótulo: número }
  horizontal: Boolean,
})

const PALETA = ['#4e79a7', '#f28e2b', '#59a14f', '#e15759', '#76b7b2', '#edc948', '#b07aa1', '#ff9da7', '#9c755f', '#bab0ac']

const canvas = ref(null)
let grafico

function desenhar() {
  grafico?.destroy()
  const escuro = tema.value === 'dark'
  const texto = escuro ? '#dee2e6' : '#495057'
  const grade = escuro ? 'rgba(255,255,255,.12)' : 'rgba(0,0,0,.1)'
  const rotulos = Object.keys(props.dados)
  const valores = Object.values(props.dados)
  const circular = props.tipo !== 'bar'

  grafico = new Chart(canvas.value, {
    type: props.tipo,
    data: {
      labels: rotulos,
      datasets: [{
        data: valores,
        backgroundColor: circular ? rotulos.map((_, i) => PALETA[i % PALETA.length]) : PALETA[0],
        borderColor: escuro ? '#212529' : '#fff',
        borderWidth: circular ? 2 : 0,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: props.horizontal ? 'y' : 'x',
      plugins: {
        legend: { display: circular, position: 'bottom', labels: { color: texto } },
      },
      scales: circular ? {} : {
        x: { ticks: { color: texto }, grid: { color: grade } },
        y: { ticks: { color: texto, precision: 0 }, grid: { color: grade }, beginAtZero: true },
      },
    },
  })
}

onMounted(desenhar)
watch([() => props.dados, tema], desenhar, { deep: true })
onBeforeUnmount(() => grafico?.destroy())
</script>

<template>
  <div class="grafico-caixa"><canvas ref="canvas"></canvas></div>
</template>
