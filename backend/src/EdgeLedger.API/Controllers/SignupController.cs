namespace EdgeLedger.API.Controllers;
using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/[controller]")]
public class SignupController : BaseController
{
    [HttpPost]
    public IActionResult Signup([FromBody] SignupRequest request)
    {
        // Here you would typically handle the signup logic, such as validating the request,
        // creating a new user in the database, and returning an appropriate response.

        // For demonstration purposes, we'll just return a success message.
        return Ok(new { message = "Signup successful", email = request.Email });
    }
}

public class SignupRequest
{
    public object Email { get; internal set; }
}