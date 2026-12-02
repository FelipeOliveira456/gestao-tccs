import { dados, porId } from './dados'

// Descreve cada listagem: a rota da API, as colunas e se a API tem busca (?search=).
export const entidades = {
  alunos: {
    titulo: 'Alunos',
    icone: 'bi-person-badge',
    lista: () => dados.alunos,
    buscaNaApi: true,
    dica: 'Buscar por nome ou matrícula',
    colunas: [
      { rotulo: 'Nome', valor: (a) => a.nome },
      { rotulo: 'Matrícula', valor: (a) => a.matricula },
      { rotulo: 'Curso', valor: (a) => porId.cursos.value[a.curso]?.nome },
      { rotulo: 'TCCs', valor: (a) => dados.tccs.filter((t) => t.aluno === a.id).length },
    ],
  },
  professores: {
    titulo: 'Professores',
    icone: 'bi-person-workspace',
    lista: () => dados.professores,
    buscaNaApi: true,
    dica: 'Buscar por nome',
    colunas: [
      { rotulo: 'Nome', valor: (p) => p.nome },
      { rotulo: 'Departamento', valor: (p) => porId.departamentos.value[p.departamento]?.nome },
      { rotulo: 'Orientações', valor: (p) => dados.tccs.filter((t) => t.orientador === p.id).length },
    ],
  },
  cursos: {
    titulo: 'Cursos',
    icone: 'bi-journal-bookmark',
    lista: () => dados.cursos,
    dica: 'Buscar por nome, sigla ou código',
    colunas: [
      { rotulo: 'Nome', valor: (c) => c.nome },
      { rotulo: 'Sigla', valor: (c) => c.sigla },
      { rotulo: 'Código', valor: (c) => c.codigo },
      { rotulo: 'Alunos', valor: (c) => dados.alunos.filter((a) => a.curso === c.id).length },
    ],
  },
  departamentos: {
    titulo: 'Departamentos',
    icone: 'bi-building',
    lista: () => dados.departamentos,
    dica: 'Buscar por nome ou sigla',
    colunas: [
      { rotulo: 'Nome', valor: (d) => d.nome },
      { rotulo: 'Sigla', valor: (d) => d.sigla },
      { rotulo: 'Unidade acadêmica', valor: (d) => porId.unidades.value[d.unidade_academica]?.sigla },
      { rotulo: 'Professores', valor: (d) => dados.professores.filter((p) => p.departamento === d.id).length },
    ],
  },
  unidades: {
    titulo: 'Unidades acadêmicas',
    icone: 'bi-bank',
    lista: () => dados.unidades,
    dica: 'Buscar por nome ou sigla',
    colunas: [
      { rotulo: 'Nome', valor: (u) => u.nome },
      { rotulo: 'Sigla', valor: (u) => u.sigla },
      { rotulo: 'Departamentos', valor: (u) => dados.departamentos.filter((d) => d.unidade_academica === u.id).length },
    ],
  },
}
