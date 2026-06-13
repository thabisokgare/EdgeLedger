namespace EdgeLedger.API.Controllers;

using Microsoft.AspNetCore.Mvc;

/// <summary>
/// Base API controller with common functionality
/// </summary>
[ApiController]
[Route("api/[controller]")]
public abstract class BaseController : ControllerBase
{
    protected IActionResult Ok<T>(T data, string? message = null)
    {
        return Ok(new { success = true, data, message });
    }

    protected IActionResult BadRequest<T>(string message, T? data = default)
    {
        return BadRequest(new { success = false, message, data });
    }

    protected IActionResult NotFound<T>(string message = "Resource not found")
    {
        return NotFound(new { success = false, message });
    }
}
