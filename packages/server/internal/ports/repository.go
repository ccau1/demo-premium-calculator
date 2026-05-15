package ports

import "github.com/demo/server/internal/domain"

// UserRepository defines the outbound port for user persistence
type UserRepository interface {
	FindByID(id string) (*domain.User, error)
	FindAll() ([]*domain.User, error)
	Save(user *domain.User) error
	Delete(id string) error
}
