<script setup>
import { computed } from 'vue'

const props = defineProps({ total: Number, porPagina: { type: Number, default: 10 } })
const pagina = defineModel({ type: Number, default: 1 })

const paginas = computed(() => Math.max(1, Math.ceil(props.total / props.porPagina)))
const inicio = computed(() => (props.total === 0 ? 0 : (pagina.value - 1) * props.porPagina + 1))
const fim = computed(() => Math.min(props.total, pagina.value * props.porPagina))
</script>

<template>
  <div class="d-flex flex-wrap justify-content-between align-items-center gap-2 mt-3">
    <small class="text-body-secondary">Mostrando {{ inicio }}-{{ fim }} de {{ total }}</small>
    <nav v-if="paginas > 1" aria-label="Paginação">
      <ul class="pagination pagination-sm mb-0">
        <li class="page-item" :class="{ disabled: pagina === 1 }">
          <button class="page-link" type="button" @click="pagina--">Anterior</button>
        </li>
        <li class="page-item disabled"><span class="page-link">{{ pagina }} / {{ paginas }}</span></li>
        <li class="page-item" :class="{ disabled: pagina === paginas }">
          <button class="page-link" type="button" @click="pagina++">Próxima</button>
        </li>
      </ul>
    </nav>
  </div>
</template>
