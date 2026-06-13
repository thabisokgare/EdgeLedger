namespace EdgeLedger.API.Controllers;

using Microsoft.AspNetCore.Mvc;

/// <summary>
/// Sample health check controller
/// </summary>
[ApiController]
[Route("api/[controller]")]
public class HealthController : BaseController
{
    [HttpGet]
    public IActionResult GetHealth()
    {
        return Ok(new { status = "healthy", timestamp = DateTime.UtcNow });
    }
}
