using EdgeLedger.Application.DTOs;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class SignupController : ControllerBase
{
    private readonly ISignupService _service;
    private readonly ILogger<SignupController> _logger;

    public SignupController(ISignupService service, ILogger<SignupController> logger)
    {
        _service = service;
        _logger = logger;
    }

    [HttpPost]
    public async Task<IActionResult> Signup([FromBody] SignupDto request)
    {
        if (request == null)
            return BadRequest("Invalid request");

        try
        {
            var id = await _service.RegisterAsync(request);

            return CreatedAtAction(nameof(Signup), new { id }, new { id });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Signup failed");
            return Conflict(ex.Message);
        }
    }
}