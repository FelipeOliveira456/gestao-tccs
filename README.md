# Trabalho Prático 2 - Gestão de TCCs: Front-end em Vue.js

<p align="center">
  <img src="https://img.shields.io/badge/Trabalho-Gest%C3%A3o%20de%20TCCs-brightgreen.svg" alt="Trabalho Gestão de TCCs">
  <img src="https://img.shields.io/badge/Vue.js-Frontend-42b883.svg" alt="Vue.js Frontend">
  <img src="https://img.shields.io/badge/Django%20REST-Backend-blue.svg" alt="Django REST Backend">
</p>

## Índice

* [Introdução](#introdução)
* [Integrantes do Grupo](#integrantes-do-grupo)
* [Recursos Utilizados](#recursos-utilizados)
* [Funcionalidades](#funcionalidades)
* [Telas do Sistema](#telas-do-sistema)
* [Instalação e Execução](#instalação-e-execução)
* [Como o Front-end Fala com a API](#como-o-front-end-fala-com-a-api)
* [Estrutura do Projeto](#estrutura-do-projeto)
* [Referências e Materiais de Apoio](#referências-e-materiais-de-apoio)

## Introdução

<a href="#índice"><img align="right" width="15" height="15" src="./docs/up-arrow.png" alt="Voltar para topo"></a>

Este é o front-end de um Sistema de Gestão de Trabalhos de Conclusão de Curso (TCC). Ele foi feito com **Vue.js 3** e consome a API REST em Django REST Framework disponibilizada pela disciplina ([projeto-gestao-tccs](https://github.com/ufla-prog-web/projeto-gestao-tccs)).

Pelo sistema é possível cadastrar TCCs com o PDF do trabalho, acompanhar e mudar o status de cada um, consultar alunos, professores, cursos, departamentos e unidades acadêmicas e ver as estatísticas em um dashboard com gráficos.

O projeto foi desenvolvido na disciplina GAC116 - Programação Web da Universidade Federal de Lavras (UFLA). O repositório tem as duas partes: o `backend`, que é a API fornecida pelo professor (sem alterações), e o `frontend`, que é o trabalho do grupo.

## Integrantes do Grupo

<a href="#índice"><img align="right" width="15" height="15" src="./docs/up-arrow.png" alt="Voltar para topo"></a>

* Felipe Geraldo
* Henrique
* Felipe Crisostomo

## Recursos Utilizados

<a href="#índice"><img align="right" width="15" height="15" src="./docs/up-arrow.png" alt="Voltar para topo"></a>

### Linguagens

* JavaScript - Linguagem do front-end
  * [Link do curso da W3Schools](https://www.w3schools.com/js/default.asp)
* HTML e CSS - Estrutura e apresentação das páginas
  * [Link do curso da W3Schools](https://www.w3schools.com/html/default.asp)
* Python - Linguagem da API (backend fornecido)
  * [Link do site Python](https://www.python.org/)

### Frameworks e Bibliotecas

* Vue.js 3 - Framework JavaScript do front-end
  * [Link do site do Vue.js](https://vuejs.org/)
* Vue Router - Rotas e navegação entre as telas
  * [Link do site do Vue Router](https://router.vuejs.org/)
* Vite - Servidor de desenvolvimento e build
  * [Link do site do Vite](https://vite.dev/)
* Bootstrap - Framework CSS, com tema claro e escuro
  * [Link do site do Bootstrap](https://getbootstrap.com/)
* Bootstrap Icons - Ícones
  * [Link do site do Bootstrap Icons](https://icons.getbootstrap.com/)
* Chart.js - Gráficos do dashboard
  * [Link do site do Chart.js](https://www.chartjs.org/)
* Django REST Framework - API do backend
  * [Link do site do DRF](https://www.django-rest-framework.org/)

### Ferramentas

* Visual Studio Code - Ambiente de Desenvolvimento Integrado
  * [Link site Visual Studio](https://code.visualstudio.com/)
* Git e GitHub - Controle de versão e hospedagem do código
  * [Link site do Git](https://git-scm.com/)
* Node.js e npm - Execução do front-end e gerenciador de pacotes
  * [Link site do Node.js](https://nodejs.org/)

## Funcionalidades

<a href="#índice"><img align="right" width="15" height="15" src="./docs/up-arrow.png" alt="Voltar para topo"></a>

* **Listagem e busca** de TCCs, alunos, professores, cursos, departamentos e unidades acadêmicas, com paginação. Em TCCs, alunos e professores a busca usa o `?search=` da API. Nas outras listas o filtro é feito na tela.
* **Filtros de TCCs** por status, tipo, semestre de defesa e curso.
* **Cadastro de TCCs** com título, resumo, palavras-chave, tipo, idioma, aluno, orientador, coorientador, banca e semestre da defesa.
* **Upload de PDF** no cadastro e na edição, enviado como `multipart/form-data`. A tela confere se o arquivo é PDF e se tem até 20 MB.
* **Link do PDF** na listagem e na página do TCC, para abrir ou baixar.
* **Alteração de status** direto na listagem ou na página do TCC (Em Elaboração, Enviado, Aprovado e Reprovado), com a mudança salva na hora.
* **Edição e exclusão** de TCCs, com confirmação antes de excluir.
* **Dashboard** com números e oito gráficos feitos a partir de `/api/tccs/estatisticas/`: status, tipo, idioma, semestre, orientadores, cursos, departamentos e unidades.
* Interface responsiva (menu recolhível e cards no celular), com tema claro e tema escuro que fica guardado no navegador.
* Mensagens de erro da API mostradas na tela, inclusive quando o backend está desligado.

## Telas do Sistema

<a href="#índice"><img align="right" width="15" height="15" src="./docs/up-arrow.png" alt="Voltar para topo"></a>

### Página inicial e TCCs

**Página inicial, com atalhos para cada área**

![Página inicial, com atalhos para cada área](./docs/telas/01-inicio.png)

**Listagem de TCCs, com busca, filtros, status e link do PDF**

![Listagem de TCCs, com busca, filtros, status e link do PDF](./docs/telas/02-tccs-lista.png)

**Busca por texto e filtro por status (os dois juntos)**

![Busca por texto e filtro por status (os dois juntos)](./docs/telas/03-tccs-busca-filtros.png)

**Status alterado direto na lista e link do PDF ao lado**

![Status alterado direto na lista e link do PDF ao lado](./docs/telas/08-tccs-status-pdf.png)

### Cadastro, edição e upload de PDF

**Formulário de cadastro**

![Formulário de cadastro](./docs/telas/04-cadastro-vazio.png)

**Arquivo que não é PDF é recusado antes do envio**

![Arquivo que não é PDF é recusado antes do envio](./docs/telas/05-cadastro-erro-arquivo.png)

**Formulário preenchido, com o PDF escolhido**

![Formulário preenchido, com o PDF escolhido](./docs/telas/06-cadastro-preenchido.png)

**Detalhe do TCC depois do cadastro, com o PDF para abrir ou baixar**

![Detalhe do TCC depois do cadastro, com o PDF para abrir ou baixar](./docs/telas/07-detalhe-com-pdf.png)

**Edição do TCC (o PDF atual pode ser trocado)**

![Edição do TCC (o PDF atual pode ser trocado)](./docs/telas/09-edicao.png)

### Dashboard

**Dashboard com números e gráficos do endpoint de estatísticas**

![Dashboard com números e gráficos do endpoint de estatísticas](./docs/telas/10-dashboard.png)

### Consultas

**Alunos, com busca pela API**

![Alunos, com busca pela API](./docs/telas/11-alunos.png)

**Professores, com busca pela API**

![Professores, com busca pela API](./docs/telas/12-professores.png)

**Cursos**

![Cursos](./docs/telas/13-cursos.png)

**Departamentos**

![Departamentos](./docs/telas/14-departamentos.png)

**Unidades acadêmicas**

![Unidades acadêmicas](./docs/telas/15-unidades.png)

### Tema escuro

**TCCs no tema escuro**

![TCCs no tema escuro](./docs/telas/16-tema-escuro-tccs.png)

**Dashboard no tema escuro**

![Dashboard no tema escuro](./docs/telas/17-tema-escuro-dashboard.png)

**Detalhe do TCC no tema escuro**

![Detalhe do TCC no tema escuro](./docs/telas/18-tema-escuro-detalhe.png)

### Responsividade

Em telas pequenas o menu vira botão e a tabela de TCCs vira uma lista de cards. Nos testes não houve rolagem horizontal em nenhuma tela, nas larguras de 360, 390, 768, 1024 e 1440 px.

<table><tr><td align="center" valign="top"><b>Início</b><br><img src="./docs/telas/19-celular-inicio.png" width="240" alt="Início"></td><td align="center" valign="top"><b>Menu</b><br><img src="./docs/telas/20-celular-menu.png" width="240" alt="Menu"></td><td align="center" valign="top"><b>TCCs</b><br><img src="./docs/telas/21-celular-tccs.png" width="240" alt="TCCs"></td><td align="center" valign="top"><b>Tema escuro</b><br><img src="./docs/telas/25-celular-tema-escuro.png" width="240" alt="Tema escuro"></td></tr></table>

<table><tr><td align="center" valign="top"><b>Detalhe</b><br><img src="./docs/telas/22-celular-detalhe.png" width="240" alt="Detalhe"></td><td align="center" valign="top"><b>Cadastro</b><br><img src="./docs/telas/23-celular-cadastro.png" width="240" alt="Cadastro"></td><td align="center" valign="top"><b>Dashboard</b><br><img src="./docs/telas/24-celular-dashboard.png" width="240" alt="Dashboard"></td></tr></table>

**Tablet (768 px)**

![Tablet (768 px)](./docs/telas/26-tablet-tccs.png)

## Instalação e Execução

<a href="#índice"><img align="right" width="15" height="15" src="./docs/up-arrow.png" alt="Voltar para topo"></a>

É preciso ter Python 3, Node.js 18 ou mais novo e Git. Use dois terminais: um para a API e outro para o front-end.

### 1. Backend (API)

```bash
cd backend
python3 -m venv venv
source venv/bin/activate        # no Windows: venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python load.py                  # carga inicial: 100 TCCs, alunos, professores...
python manage.py runserver
```

A API fica em `http://127.0.0.1:8000/api/`.

### 2. Front-end

```bash
cd frontend
npm install
npm run dev
```

Abra `http://localhost:5173/`.

### Variáveis opcionais

| Variável | Para que serve | Padrão |
|---|---|---|
| `VITE_BACKEND` | Endereço da API usado pelo proxy do Vite (`npm run dev`) | `http://127.0.0.1:8000` |
| `VITE_API_URL` | Endereço da API para chamar sem proxy (por exemplo, em um build publicado) | vazio, usa `/api` |

Se a porta 8000 já estiver em uso, rode o Django em outra porta e avise o Vite:

```bash
python manage.py runserver 8011
VITE_BACKEND=http://127.0.0.1:8011 npm run dev
```

Para gerar a versão final do front-end: `npm run build` (a saída vai para `frontend/dist`).

## Como o Front-end Fala com a API

<a href="#índice"><img align="right" width="15" height="15" src="./docs/up-arrow.png" alt="Voltar para topo"></a>

Em desenvolvimento, o Vite repassa `/api` e `/media` para o Django. O navegador só conversa com a porta 5173 e não há problema de CORS.

| Tela | Chamadas |
|---|---|
| Listagens | `GET /api/{alunos,professores,cursos,departamentos,unidades-academicas}/` e `?search=` em alunos e professores |
| TCCs | `GET /api/tccs/` e `GET /api/tccs/?search=texto` |
| Cadastro | `POST /api/tccs/` com `FormData` (campos e `arquivo`) |
| Edição | `GET` e `PATCH /api/tccs/{id}/` com `FormData` |
| Mudar status | `PATCH /api/tccs/{id}/` com `{ "status": "2" }` |
| Exclusão | `DELETE /api/tccs/{id}/` |
| Dashboard | `GET /api/tccs/estatisticas/` |

Status: `0` Em Elaboração, `1` Enviado, `2` Aprovado e `3` Reprovado. Como a API entrega só os ids de aluno, orientador e curso, o front-end carrega as listas uma vez (`src/dados.js`) e troca o id pelo nome nas telas.

## Estrutura do Projeto

<a href="#índice"><img align="right" width="15" height="15" src="./docs/up-arrow.png" alt="Voltar para topo"></a>

```text
.
├── README.md
├── Changelog.md
├── LICENSE
├── docs/
│   ├── up-arrow.png
│   └── telas/                  # imagens usadas neste README
├── backend/                    # API Django REST fornecida pelo professor
│   ├── manage.py
│   ├── load.py                 # carga inicial do banco
│   ├── requirements.txt
│   ├── core/                   # models, serializers, views e urls
│   └── tcc_project/            # configurações do Django
└── frontend/                   # Vue 3 + Vite
    ├── index.html
    ├── package.json
    ├── vite.config.js          # proxy para a API
    └── src/
        ├── main.js             # inicia o app
        ├── App.vue             # barra de navegação, tema e rodapé
        ├── router.js           # rotas (o menu nasce delas)
        ├── api.js              # chamadas HTTP e tratamento de erros
        ├── dados.js            # listas de apoio e troca de id por nome
        ├── entidades.js        # colunas de cada listagem
        ├── formato.js          # status, tipos, idiomas e semestres
        ├── tema.js             # tema claro e escuro
        ├── style.css
        ├── components/
        │   ├── Carregando.vue  # carregando e erro
        │   ├── Paginacao.vue
        │   ├── StatusSelect.vue  # troca de status
        │   └── Grafico.vue     # Chart.js
        └── views/
            ├── Inicio.vue
            ├── Tccs.vue        # lista, busca e filtros
            ├── TccForm.vue     # cadastro e edição, com upload de PDF
            ├── TccDetalhe.vue
            ├── Listagem.vue    # alunos, professores, cursos, departamentos, unidades
            └── Dashboard.vue
```

## Referências e Materiais de Apoio

<a href="#índice"><img align="right" width="15" height="15" src="./docs/up-arrow.png" alt="Voltar para topo"></a>

* [Repositório do backend (ufla-prog-web/projeto-gestao-tccs)](https://github.com/ufla-prog-web/projeto-gestao-tccs)
* [Tutorial de Django REST Framework da disciplina](https://github.com/ufla-prog-web/aula-djangorest-01)
* [Documentação do Vue.js](https://vuejs.org/guide/introduction.html)
* [Documentação do Vite](https://vite.dev/guide/)
* [Documentação do Chart.js](https://www.chartjs.org/docs/latest/)
* [Documentação do Bootstrap 5.3](https://getbootstrap.com/docs/5.3/)
