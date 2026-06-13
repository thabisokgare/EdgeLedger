using EdgeLedger.API.Controllers;
using EdgeLedger.API.Middlewares;
using EdgeLedger.Domain.Interfaces;
using Microsoft.AspNetCore.Builder;
using Microsoft.EntityFrameworkCore;
using Npgsql;

var builder = WebApplication.CreateBuilder(args);

// Add services
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
// Application
builder.Services.AddScoped<ISignupService, SignupService>();

// Infrastructure
builder.Services.AddScoped<ISignUpRepository, SignUpRepository>();
builder.Services.AddScoped(typeof(IRepository<>), typeof(Repository<>));

// Database
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseNpgsql(builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();

// Swagger must be enabled BEFORE SwaggerUI
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();

    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/swagger/v1/swagger.json", "EdgeLedger API v1");
        options.RoutePrefix = string.Empty; // Swagger at root
    });
}

// Middleware pipeline (ORDER MATTERS)
app.UseHttpsRedirection();

app.UseMiddleware<ExceptionHandlingMiddleware>();

app.UseAuthorization();

app.MapControllers();

app.Run();
