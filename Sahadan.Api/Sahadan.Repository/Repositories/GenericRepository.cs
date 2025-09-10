using Microsoft.EntityFrameworkCore;
using Sahadan.Core.Repositories;

namespace Sahadan.Repository.Repositories
{
    public class GenericRepository<T> : IGenericRepository<T> where T : class
    {
        protected readonly SahadanDbContext _context;
        private readonly DbSet<T> _dbSet;

        public GenericRepository(SahadanDbContext context)
        {
            _context = context;
            _dbSet = _context.Set<T>();
        }

        public async Task<T> GetByIdAsync(int id) => await _dbSet.FindAsync(id);

        public async Task<IEnumerable<T>> GetAllAsync() => await _dbSet.ToListAsync();

        public async Task AddAsync(T entity) => await _dbSet.AddAsync(entity);

        public void Update(T entity) => _dbSet.Update(entity);

        public Task Remove(T entity)
        {
            _dbSet.Remove(entity);
            return Task.CompletedTask; // asenkron olarak işaretlenir
        }

        public async Task<int> SaveChangesAsync() => await _context.SaveChangesAsync();
    }
}
