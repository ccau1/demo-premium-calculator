package main

import (
	"log"
	"net/http"

	"github.com/demo/server/internal/adapters/http"
	"github.com/demo/server/internal/adapters/repository"
	"github.com/demo/server/internal/services"
	"github.com/gorilla/mux"
)

func main() {
	// Wire dependencies (hexagonal architecture)
	userRepo := repository.NewInMemoryUserRepository()
	userService := services.NewUserService(userRepo)
	userHandler := adapters.NewUserHandler(userService)

	r := mux.NewRouter()
	r.HandleFunc("/api/health", func(w http.ResponseWriter, r *http.Request) {
		w.WriteHeader(http.StatusOK)
		w.Write([]byte(`{"status":"ok"}`))
	}).Methods("GET")

	userHandler.RegisterRoutes(r.PathPrefix("/api/users").Subrouter())

	addr := ":8080"
	log.Printf("Server starting on %s", addr)
	if err := http.ListenAndServe(addr, r); err != nil {
		log.Fatalf("Server failed: %v", err)
	}
}
