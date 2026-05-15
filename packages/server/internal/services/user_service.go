package services

import (
	"time"

	"github.com/demo/server/internal/domain"
	"github.com/demo/server/internal/ports"
)

// userService implements the inbound port (business logic)
type userService struct {
	repo ports.UserRepository
}

// Ensure interface compliance
var _ ports.UserService = (*userService)(nil)

// NewUserService creates a new user service
func NewUserService(repo ports.UserRepository) ports.UserService {
	return &userService{repo: repo}
}

func (s *userService) GetUser(id string) (*domain.User, error) {
	return s.repo.FindByID(id)
}

func (s *userService) ListUsers() ([]*domain.User, error) {
	return s.repo.FindAll()
}

func (s *userService) CreateUser(name, email string) (*domain.User, error) {
	user := &domain.User{
		ID:        generateID(),
		Name:      name,
		Email:     email,
		CreatedAt: time.Now().UTC(),
	}
	if err := user.Validate(); err != nil {
		return nil, err
	}
	if err := s.repo.Save(user); err != nil {
		return nil, err
	}
	return user, nil
}

func (s *userService) DeleteUser(id string) error {
	return s.repo.Delete(id)
}

func generateID() string {
	return time.Now().Format("20060102150405") + "-user"
}
