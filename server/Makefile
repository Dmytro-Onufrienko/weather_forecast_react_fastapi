COMPOSE     := docker compose -f ../docker-compose.yml
UV          := uv

APP         ?= src.main:app
HOST        ?= 127.0.0.1
PORT        ?= 8000

DB_USERNAME ?= hokage
DB_NAME     ?= weather

CACHE_DIR   := .cache
export PYTHONPYCACHEPREFIX := $(CACHE_DIR)/pycache

.DEFAULT_GOAL := help
.PHONY: help setup env deps dev up down restart logs ps \
        run migrate revision downgrade psql redis reset \
        lint format typecheck check clean

setup: env deps up migrate ## Set everything up: .env, dependencies, database, migrations

deps:
	$(UV) sync

# --- application --------------------------------------------------------------

dev:
	$(UV) run uvicorn $(APP) --reload --host $(HOST) --port $(PORT)

# --- infrastructure ----------------------------------------------------------

run: ## Run everything in docker (databases + server with hot reload), Ctrl+C stops
	$(COMPOSE) up --build

up: ## Start only Postgres and Redis and wait until they are healthy
	$(COMPOSE) up -d --wait postgres redis

down: ## Stop the containers (data is kept)
	$(COMPOSE) down

restart: down up ## Restart the containers

# --- migrations ----------------------------------------------------------------

migrate: ## Apply migrations up to the latest
	$(UV) run alembic upgrade head

revision: ## Generate a migration: make revision m="description"
	@test -n "$(m)" || { echo 'Pass a description: make revision m="add user table"'; exit 1; }
	$(UV) run alembic revision --autogenerate -m "$(m)"

downgrade: ## Roll back one migration
	$(UV) run alembic downgrade -1

# --- quality ------------------------------------------------------------------

lint: ## Check style
	uvx ruff check .

typecheck: ## Check types
	$(UV) run --with mypy mypy src

check: lint typecheck ## lint + typecheck

clean: ## Remove every cache
	rm -rf $(CACHE_DIR)
	find . -type d -name __pycache__ -not -path './.venv/*' -exec rm -rf {} +
