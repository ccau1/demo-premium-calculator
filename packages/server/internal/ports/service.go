package ports

import "github.com/demo/server/internal/domain"

// UserService defines the inbound port for user business logic
type UserService interface {
	GetUser(id string) (*domain.User, error)
	ListUsers() ([]*domain.User, error)
	CreateUser(name, email string) (*domain.User, error)
	DeleteUser(id string) error
}
