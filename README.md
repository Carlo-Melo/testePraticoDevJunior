# Teste Pratico - Dev Junior Python/Django

Este repositorio esta organizado em dois projetos separados:

- `backend/`: Django + DRF (API)
- `clientes-app/`: Angular (frontend)

O objetivo e permitir inativacao/reativacao de clientes e fazer com que, por padrao, clientes inativos nao aparecam na listagem.

---

## Arquitetura

**Backend (Django/DRF)**

- Persistencia e regras de negocio ficam no backend.
- Exposicao de dados via API REST (JSON) em `/api/clientes/`.
- Banco de dados: SQLite (desenvolvimento).
- Seed: comando `seed_clientes` para gerar massa inicial idempotente.

**Frontend (Angular)**

- Aplicacao SPA separada (porta 4200) consumindo a API do backend (porta 8000).
- Estado com Signals + filtro via query param `?mostrar_inativos=1`.
- UI com um design system simples definido em `clientes-app/src/styles.css`.

Estrutura principal:

```
ms_test/
  backend/
    manage.py
    ms_test/            # settings/urls/wsgi/asgi
    clientes/           # model, serializer, api views, seed, testes
  clientes-app/
    src/app/            # componente e service da UI
```

---

## Endpoints da API

Listar clientes (por padrao, somente ativos):

```
GET /api/clientes/
```

Listar todos (inclui inativos):

```
GET /api/clientes/?mostrar_inativos=1
```

Inativar:

```
PATCH /api/clientes/{id}/inativar/
```

Reativar:

```
PATCH /api/clientes/{id}/reativar/
```

---

## Como rodar

### Requisitos

- Python 3.11+ (recomendado)
- Node 18+ (recomendado)

### Backend (Django)

Na raiz do repo (`ms_test/`):

```bat
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r backend\requirements.txt
python backend\manage.py migrate
python backend\manage.py seed_clientes
python backend\manage.py runserver 8000
```

Se voce ja estiver dentro de `backend/`, os comandos ficam:

```bat
pip install -r requirements.txt
python manage.py migrate
python manage.py seed_clientes
python manage.py runserver 8000
```

### Frontend (Angular)

Em outro terminal, na raiz do repo:

```bat
cd clientes-app
npm.cmd install
npm.cmd start
```

Abrir:

- Frontend: `http://localhost:4200`
- Backend: `http://127.0.0.1:8000/api/clientes/`

Para visualizar inativos no frontend:

- `http://localhost:4200/?mostrar_inativos=1`

---

## Testes

Backend:

```bat
python backend\manage.py test clientes -v 2
```

Frontend:

```bat
cd clientes-app
npm.cmd test -- --watch=false
```

---

## O que foi implementado

### Backend

- Model `Cliente`: adicionado campo booleano `ativo` (default `True`).
- Listagem: por padrao retorna apenas `ativo=True`; com `mostrar_inativos=1` retorna todos.
- Acoes: endpoints `PATCH` para `inativar` e `reativar` clientes (sem deletar registro).
- Seed: `seed_clientes` gera 10 clientes com combinacao de ativos e inativos e e idempotente.
- Testes automatizados:
  - listagem padrao (somente ativos)
  - listagem com filtro (todos)
  - inativar/reativar via API
  - idempotencia do seed
- Configuracao: DRF + CORS habilitados para permitir o frontend consumir a API em dev.

### Frontend

- Angular com componente standalone + Signals para estado (clientes, loading, erro).
- Filtro via query param `mostrar_inativos` e toggle na tela.
- Acoes de inativar/reativar e recarregar lista mantendo o filtro.
- UI com design system (tokens, tabela, badges e botoes) em `clientes-app/src/styles.css`.

---

## Checklist para o video (10 min)

1. Subir backend e frontend.
2. Rodar `seed_clientes`.
3. Mostrar listagem padrao (somente ativos).
4. Ativar o filtro de inativos (`?mostrar_inativos=1`) e mostrar todos.
5. Inativar e reativar um cliente e mostrar o reflexo na listagem.
6. Rodar testes (backend e frontend) e mostrar tudo OK.
