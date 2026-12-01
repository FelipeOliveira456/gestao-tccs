<script setup>
import { computed } from 'vue'
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { alternarTema, tema } from './tema'

// O menu vem das rotas marcadas com meta.menu.
const router = useRouter()
const itensMenu = computed(() =>
  router
    .getRoutes()
    .filter((rota) => rota.meta.menu)
    .sort((a, b) => a.meta.ordem - b.meta.ordem),
)
</script>

<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary border-bottom">
    <div class="container">
      <RouterLink class="navbar-brand" to="/"><i class="bi bi-mortarboard-fill me-2"></i>Gestão de TCCs</RouterLink>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu" aria-label="Abrir menu">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div id="menu" class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto">
          <li v-for="rota in itensMenu" :key="rota.path" class="nav-item">
            <RouterLink class="nav-link" :to="rota.path">
              <i :class="['bi', rota.meta.icone, 'me-1']"></i>{{ rota.meta.menu }}
            </RouterLink>
          </li>
        </ul>
        <button class="btn btn-outline-secondary btn-sm" type="button" :title="tema === 'dark' ? 'Tema claro' : 'Tema escuro'" @click="alternarTema">
          <i :class="['bi', tema === 'dark' ? 'bi-sun-fill' : 'bi-moon-stars-fill']"></i>
          {{ tema === 'dark' ? 'Claro' : 'Escuro' }}
        </button>
      </div>
    </div>
  </nav>

  <main class="container py-4">
    <RouterView />
  </main>

  <footer class="container py-4 text-center text-body-secondary small">
    GAC116 - Programação Web · UFLA
  </footer>
</template>
