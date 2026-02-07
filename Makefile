.DEFAULT_GOAL := help

.PHONY: help clean build test coverage release

help: ## Show available targets
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  %-15s %s\n", $$1, $$2}'

clean: ## Remove build artifacts
	rm -rf dist coverage

build: clean ## Build TypeScript to ESM
	npx tsc -p tsconfig.esm.json

test: ## Run tests
	npx vitest run

coverage: ## Run tests with coverage
	npx vitest run --coverage

release: clean build test ## Prepare for release
	@echo "Release artifacts ready in dist/"
