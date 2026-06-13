using EdgeLedger.Domain.Entities;
using EdgeLedger.Domain.Interfaces;

public interface ISignUpRepository : IRepository<SignupEntity>
{
    Task<SignupEntity?> GetByUsernameAsync(string username);
    Task<SignupEntity?> GetByEmailAsync(string email);
    Task<bool> UserExistsAsync(string username);
}