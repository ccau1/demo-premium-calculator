package repository

import (
	"sync"

	"github.com/demo/server/internal/domain"
	"github.com/demo/server/internal/ports"
)

// inMemoryUserRepository implements the outbound port (adapter)
type inMemoryUserRepository struct {
	mu    sync.RWMutex
	users map[string]*domain.User
}

// Ensure interface compliance
var _ ports.UserRepository = (*inMemoryUserRepository)(nil)

// NewInMemoryUserRepository creates a new in-memory user repository
func NewInMemoryUserRepository() ports.UserRepository {
	return &inMemoryUserRepository{
		users: make(map[string]*domain.User),
	}
}

func (r *inMemoryUserRepository) FindByID(id string) (*domain.User, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()

	user, ok := r.users[id]
	if !ok {
		return nil, domain.ErrUserNotFound
	}
	return user, nil
}

func (r *inMemoryUserRepository) FindAll() ([]*domain.User, error) {
	r.mu.RLock()
	defer r.mu.RUnlock()

	list := make([]*domain.User, 0, len(r.users))
	for _, u := range r.users {
		list = append(list, u)
	}
	return list, nil
}

func (r *inMemoryUserRepository) Save(user *domain.User) error {
	r.mu.Lock()
	defer r.mu.Unlock()

	r.users[user.ID] = user
	return nil
}

func (r *inMemoryUserRepository) Delete(id string) error {
	r.mu.Lock()
	defer r.mu.Unlock()

	delete(r.users, id)
	return nil
}
