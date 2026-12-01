<script setup>
import { computed, onMounted, ref } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { api } from '../api'

const router = useRouter()
const total = ref(null)

// Os cards de atalho vêm das rotas que têm menu (menos a própria página inicial).
const atalhos = computed(() =>
  router
    .getRoutes()
    .filter((rota) => rota.meta.menu && rota.path !== '/')
    .sort((a, b) => a.meta.ordem - b.meta.ordem),
)

const descricoes = {
  '/tccs': 'Listagem, busca, cadastro com PDF e mudança de status.',
  '/dashboard': 'Gráficos com as estatísticas dos trabalhos.',
  '/alunos': 'Consulta de alunos por nome ou matrícula.',
  '/professores': 'Consulta de professores e orientações.',
  '/cursos': 'Cursos e quantidade de alunos.',
  '/departamentos': 'Departamentos e suas unidades.',
  '/unidades': 'Unidades acadêmicas da universidade.',
}

onMounted(async () => {
  try {
    total.value = (await api.listar('tccs/estatisticas')).total_geral
  } catch {
    total.value = null // a API pode estar desligada; as telas mostram o erro
  }
})
</script>

<template>
  <div>
    <div class="py-4">
      <h1 class="display-6 fw-bold">Gestão de Trabalhos de Conclusão de Curso</h1>
      <p class="lead text-body-secondary mb-2">
        Cadastre TCCs com PDF, acompanhe o status de cada trabalho e consulte alunos, professores e cursos.
      </p>
      <p v-if="total !== null" class="mb-0"><span class="badge text-bg-primary fs-6">{{ total }}</span> TCCs cadastrados</p>
    </div>

    <div class="row g-3">
      <div v-for="rota in atalhos" :key="rota.path" class="col-12 col-md-6 col-lg-4">
        <RouterLink :to="rota.path" class="card h-100 text-decoration-none">
          <div class="card-body">
            <i :class="['bi', rota.meta.icone, 'fs-2 text-primary']"></i>
            <h2 class="h5 mt-2">{{ rota.meta.menu }}</h2>
            <p class="mb-0 text-body-secondary">{{ descricoes[rota.path] }}</p>
          </div>
        </RouterLink>
      </div>
    </div>
  </div>
</template>
