<script setup>
import { ref } from 'vue'
import { api } from '../api'
import { STATUS, classeDoStatus } from '../formato'
import { recarregarTccs } from '../dados'

const props = defineProps({ tcc: { type: Object, required: true } })
const emit = defineEmits(['alterado', 'erro'])

const salvando = ref(false)

// Troca só o status: PATCH com JSON, sem mexer no arquivo.
async function trocar(evento) {
  const novo = evento.target.value
  if (novo === props.tcc.status) return
  salvando.value = true
  try {
    const atualizado = await api.atualizar('tccs', props.tcc.id, { status: novo })
    await recarregarTccs()
    emit('alterado', atualizado)
  } catch (e) {
    evento.target.value = props.tcc.status
    emit('erro', e.message)
  } finally {
    salvando.value = false
  }
}
</script>

<template>
  <div class="d-inline-flex align-items-center gap-2">
    <select class="form-select form-select-sm" style="min-width: 150px" :disabled="salvando" :value="tcc.status" aria-label="Status do TCC" @change="trocar">
      <option v-for="(info, codigo) in STATUS" :key="codigo" :value="String(codigo)">{{ info.nome }}</option>
    </select>
    <span v-if="salvando" class="spinner-border spinner-border-sm"></span>
    <span v-else class="badge" :class="classeDoStatus(tcc.status)">&nbsp;</span>
  </div>
</template>
