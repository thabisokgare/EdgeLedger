using EdgeLedger.Application.DTOs;

public interface ISignupService
{
    Task<int> RegisterAsync(SignupDto dto);
}