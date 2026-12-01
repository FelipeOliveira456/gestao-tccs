export const STATUS = {
  0: { nome: 'Em Elaboração', classe: 'text-bg-secondary' },
  1: { nome: 'Enviado', classe: 'text-bg-info' },
  2: { nome: 'Aprovado', classe: 'text-bg-success' },
  3: { nome: 'Reprovado', classe: 'text-bg-danger' },
}

export const TIPOS = {
  MONOGRAFIA: 'Monografia',
  RELATORIO_ESTAGIO: 'Relatório de Estágio',
  RELATORIO_TECNICO: 'Relatório Técnico',
  ARTIGO: 'Artigo',
}

export const IDIOMAS = { PT: 'Português', EN: 'Inglês' }

export const SEMESTRES = [
  '2020/1', '2020/2', '2021/1', '2021/2', '2022/1', '2022/2',
  '2023/1', '2023/2', '2024/1', '2024/2', '2025/1', '2025/2', '2026/1',
]

export function nomeDoStatus(codigo) {
  return STATUS[codigo]?.nome ?? codigo
}

export function classeDoStatus(codigo) {
  return STATUS[codigo]?.classe ?? 'text-bg-secondary'
}

// Remove acentos e caixa para a busca local.
export function normalizar(texto) {
  return String(texto ?? '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}
