using EdgeLedger.Domain.Entities;
using EdgeLedger.Domain.Interfaces;
using Microsoft.EntityFrameworkCore;

public class SignUpRepository : ISignUpRepository
{
    private readonly AppDbContext _context;

    public SignUpRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<SignupEntity?> GetByUsernameAsync(string username)
        => await _context.Signups.FirstOrDefaultAsync(x => x.Username == username);

    public async Task<SignupEntity?> GetByEmailAsync(string email)
        => await _context.Signups.FirstOrDefaultAsync(x => x.Email == email);

    public async Task<bool> UserExistsAsync(string username)
        => await _context.Signups.AnyAsync(x => x.Username == username);

    // Generic methods (can delegate or implement)
    public async Task<IEnumerable<SignupEntity>> GetAllAsync()
        => await _context.Signups.ToListAsync();

    public async Task<SignupEntity?> GetByIdAsync(int id)
        => await _context.Signups.FindAsync(id);

    public async Task<SignupEntity> AddAsync(SignupEntity entity)
    {
        _context.Signups.Add(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task<SignupEntity> UpdateAsync(SignupEntity entity)
    {
        _context.Signups.Update(entity);
        await _context.SaveChangesAsync();
        return entity;
    }

    public async Task<bool> DeleteAsync(int id)
    {
        var entity = await GetByIdAsync(id);
        if (entity == null) return false;

        _context.Signups.Remove(entity);
        await _context.SaveChangesAsync();
        return true;
    }
}