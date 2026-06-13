using EdgeLedger.Domain.Entities;
using EdgeLedger.Domain.Interfaces;
using EdgeLedger.Application.DTOs;

public class SignupService : ISignupService
{
    private readonly ISignUpRepository _repo;

    public SignupService(ISignUpRepository repo)
    {
        _repo = repo;
    }

    public async Task<int> RegisterAsync(SignupDto dto)
    {
        // 1. Check duplicates
        if (await _repo.UserExistsAsync(dto.Username))
            throw new Exception("Username already exists");

        if (await _repo.GetByEmailAsync(dto.Email) != null)
            throw new Exception("Email already exists");

        // 2. Hash password
        var hashedPassword = BCrypt.Net.BCrypt.HashPassword(dto.Password);

        // 3. Create entity
        var user = new SignupEntity
        {
            Username = dto.Username,
            FullName = dto.FullName,
            PhoneNumber = dto.PhoneNumber,
            Email = dto.Email,
            PasswordHash = hashedPassword
        };

        // 4. Save
        await _repo.AddAsync(user);

        return user.Id;
    }
}