<script setup>
defineProps({ erro: String, carregando: Boolean })
defineEmits(['tentar-de-novo'])
</script>

<template>
  <div v-if="erro" class="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
    <span style="white-space: pre-line">{{ erro }}</span>
    <button class="btn btn-sm btn-outline-danger ms-3" type="button" @click="$emit('tentar-de-novo')">Tentar de novo</button>
  </div>
  <div v-else-if="carregando" class="text-center py-5" role="status">
    <div class="spinner-border text-primary"></div>
    <div class="mt-2 text-body-secondary">Carregando...</div>
  </div>
</template>
