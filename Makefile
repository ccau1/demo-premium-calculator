.PHONY: help install up down up-docker down-docker \
        up-web down-web up-mobile down-mobile up-ios down-ios \
        up-server down-server up-shared build-shared \
        logs-web logs-mobile logs-ios logs-server status clean \
        init-mobile open-web open-mobile

PID_DIR  := .pids
MAKE_DIR := .make

install: $(MAKE_DIR)/pnpm-installed

$(MAKE_DIR)/pnpm-installed: pnpm-workspace.yaml packages/*/package.json
	@mkdir -p $(MAKE_DIR)
	@echo "Installing dependencies..."
	@pnpm install
	@touch $@

help:
	@echo "Usage: make <target>"
	@echo ""
	@echo "  up              Start all services"
	@echo "  down            Stop all services"
	@echo "  status          Show running services"
	@echo ""
	@echo "  up-docker       Start web + server via Docker Compose"
	@echo "  down-docker     Stop web + server Docker containers"
	@echo "  logs-web        Tail web container logs"
	@echo "  logs-server     Tail server container logs"
	@echo ""
	@echo "  up-web          Start web locally (Vite picks an available port)"
	@echo "  down-web        Stop local web"
	@echo "  up-server       Start server locally (Go)"
	@echo "  down-server     Stop local server"
	@echo "  up-mobile       Start mobile Metro bundler"
	@echo "  down-mobile     Stop mobile Metro bundler"
	@echo "  up-ios          Launch iOS simulator"
	@echo "  down-ios        Stop iOS simulator"
	@echo "  init-mobile     Generate iOS/Android native projects"
	@echo ""
	@echo "  open-web        Open web app in browser"
	@echo "  open-mobile     Open mobile app in iOS simulator"
	@echo ""
	@echo "  clean           Remove PID files and local logs"

up-docker:
	@echo "Building and starting web + server with Docker Compose..."
	@docker-compose up -d --build

down-docker:
	@docker-compose down

logs-web:
	@docker-compose logs -f web

logs-server:
	@docker-compose logs -f server

up-shared: build-shared

build-shared: $(MAKE_DIR)/pnpm-installed
	@echo "Building shared packages..."
	@pnpm --filter @demo/fe-shared build
	@pnpm --filter @demo/fe-shared-ui build

up-web: $(MAKE_DIR)/pnpm-installed
	@bash $(MAKE_DIR)/stop-bg.sh web $(PID_DIR) 2>/dev/null || true
	@bash $(MAKE_DIR)/start-bg.sh web packages/web "pnpm dev" $(PID_DIR)

down-web:
	@bash $(MAKE_DIR)/stop-bg.sh web $(PID_DIR)

open-web:
	@open http://localhost:5173

up-mobile: $(MAKE_DIR)/pnpm-installed
	@bash $(MAKE_DIR)/stop-bg.sh mobile $(PID_DIR) 2>/dev/null || true
	@bash .make/cleanup-port.sh 8081 2>/dev/null || true
	@bash $(MAKE_DIR)/start-bg.sh mobile packages/mobile "npx expo start" $(PID_DIR)

down-mobile:
	@bash $(MAKE_DIR)/stop-bg.sh mobile $(PID_DIR) 2>/dev/null || true
	@pkill -f "expo start" 2>/dev/null || true
	@rm -f /tmp/start-expo.command

init-mobile:
	@echo "Expo projects do not require native iOS/Android project generation."
	@echo "Run 'make up' to start the Expo development server and iOS simulator."

up-ios:
	@echo "Expo handles the iOS simulator automatically via 'make open-mobile'."

down-ios:
	@bash $(MAKE_DIR)/stop-ios.sh $(PID_DIR) 2>/dev/null || true

open-mobile:
	@bash .make/cleanup-port.sh 8081 2>/dev/null || true
	@bash .make/open-expo-ios.sh packages/mobile $(PID_DIR)

up-server:
	@bash $(MAKE_DIR)/stop-bg.sh server $(PID_DIR) 2>/dev/null || true
	@lsof -ti:8080 | xargs kill -9 2>/dev/null || true
	@if ! command -v go >/dev/null 2>&1; then 		echo "ERROR: Go is not installed. Install it with: brew install go"; 		exit 1; 	fi
	@bash $(MAKE_DIR)/start-bg.sh server packages/server "go run cmd/server/main.go" $(PID_DIR)
	@sleep 1
	@if [ -f $(PID_DIR)/server.pid ]; then 		PID=$$(cat $(PID_DIR)/server.pid); 		if ! kill -0 $$PID 2>/dev/null; then 			echo ""; 			echo "ERROR: Server failed to start (port 8080 may already be in use)."; 			echo "Log:"; 			cat $(PID_DIR)/server.log | tail -5; 			exit 1; 		fi 	fi

down-server:
	@bash $(MAKE_DIR)/stop-bg.sh server $(PID_DIR)

up: down up-shared up-web up-server
	@make open-web 2>/dev/null || true
	@make open-mobile 2>/dev/null || true
	@make status
	@echo ""
	@echo "========================================"
	@echo "  Web:    http://localhost:5173"
	@echo "  Server: http://localhost:8080"
	@echo "  Metro:  http://localhost:8081  (in Terminal window)"
	@echo "========================================"
	@echo ""

down: down-docker down-mobile down-server down-web
	@echo "All services stopped."

status:
	@echo "Docker Compose services:"
	@docker-compose ps 2>/dev/null || echo "  (Docker Compose not running)"
	@echo ""
	@echo "Local background services:"
	@for svc in web server; do 		if [ -f $(PID_DIR)/$$svc.pid ]; then 			PID=$$(cat $(PID_DIR)/$$svc.pid); 			if kill -0 $$PID 2>/dev/null; then 				echo "  $$svc  -> PID $$PID (running)"; 			else 				echo "  $$svc  -> PID $$PID (dead)"; 			fi 		else 			echo "  $$svc  -> stopped"; 		fi 	done
	@echo ""
	@if pgrep -f "expo start" > /dev/null 2>&1; then 		echo "  mobile -> running (Terminal window)"; 	else 		echo "  mobile -> stopped"; 	fi

clean:
	@rm -rf $(PID_DIR)
	@echo "Cleaned up PID files and local logs."
