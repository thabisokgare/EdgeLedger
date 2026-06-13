# Development Guide

## Project Structure Summary

This is a Clean Architecture implementation in C# with ASP.NET Core. The architecture is divided into 4 main layers:

### 1. Domain Layer (EdgeLedger.Domain)
**Purpose**: Contains the core business logic and domain models
- **Entities**: Core business objects that represent real-world concepts
- **Interfaces**: Contracts for repositories and domain services
- **Enums**: Domain-specific enumerations
- **No External Dependencies**: Completely independent of frameworks

### 2. Application Layer (EdgeLedger.Application)
**Purpose**: Implements use cases and coordinates domain logic
- **Services**: Application services that orchestrate domain logic
- **DTOs**: Data Transfer Objects for API communication
- **Interfaces**: Service interfaces for dependency injection
- **Dependencies**: Domain layer only

### 3. Infrastructure Layer (EdgeLedger.Infrastructure)
**Purpose**: Handles external concerns like databases and APIs
- **Data**: Entity Framework DbContext and database migrations
- **Repositories**: Repository pattern implementations for data access
- **Services**: Implementations of external services
- **Dependencies**: Domain and Application layers

### 4. API Layer (EdgeLedger.API)
**Purpose**: Provides HTTP endpoints and request handling
- **Controllers**: REST API endpoints (inherit from BaseController)
- **Middlewares**: Cross-cutting concerns (error handling, logging, etc.)
- **Configuration**: Startup configuration and dependency injection setup
- **Dependencies**: All other layers

## Key Patterns Used

### Repository Pattern
- Abstracts data access logic
- Defined in Domain, implemented in Infrastructure

### Dependency Injection
- Configure in `Program.cs`
- Promotes loose coupling and testability

### Unit of Work Pattern
- Coordinates multiple repositories
- Ensures data consistency

### Data Transfer Objects (DTOs)
- Separate API contracts from domain models
- Prevents exposing internal domain structures

## Development Workflow

### Creating a New Entity

1. Create entity in `EdgeLedger.Domain/Entities/`:
```csharp
public class YourEntity : BaseEntity
{
    public string Name { get; set; }
    // Add properties
}
```

2. Create repository interface in `EdgeLedger.Domain/Interfaces/`:
```csharp
public interface IYourEntityRepository : IRepository<YourEntity>
{
    // Add custom methods if needed
}
```

3. Create DTOs in `EdgeLedger.Application/DTOs/`:
```csharp
public class YourEntityDto
{
    public int Id { get; set; }
    public string Name { get; set; }
}
```

4. Create service in `EdgeLedger.Application/Services/`:
```csharp
public class YourEntityService
{
    private readonly IYourEntityRepository _repository;
    
    public YourEntityService(IYourEntityRepository repository)
    {
        _repository = repository;
    }
}
```

5. Implement repository in `EdgeLedger.Infrastructure/Repositories/`:
```csharp
public class YourEntityRepository : IYourEntityRepository
{
    private readonly DbContext _context;
    
    public YourEntityRepository(DbContext context)
    {
        _context = context;
    }
}
```

6. Create controller in `EdgeLedger.API/Controllers/`:
```csharp
[ApiController]
[Route("api/[controller]")]
public class YourEntityController : BaseController
{
    private readonly YourEntityService _service;
    
    public YourEntityController(YourEntityService service)
    {
        _service = service;
    }
}
```

## Configuration

All configuration happens in `EdgeLedger.API/Program.cs`:

```csharp
// Add services
builder.Services.AddScoped<IYourEntityRepository, YourEntityRepository>();
builder.Services.AddScoped<YourEntityService>();

// Add DbContext
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(connectionString)
);
```

## Testing

Unit tests go in `EdgeLedger.Tests/Unit/`
Integration tests go in `EdgeLedger.Tests/Integration/`

Example unit test:
```csharp
public class YourServiceTests
{
    private readonly Mock<IRepository> _mockRepository;
    private readonly YourService _service;
    
    public YourServiceTests()
    {
        _mockRepository = new Mock<IRepository>();
        _service = new YourService(_mockRepository.Object);
    }
    
    [Fact]
    public async Task GetById_WithValidId_ReturnsEntity()
    {
        // Arrange
        var id = 1;
        var expected = new YourEntity { Id = id, Name = "Test" };
        _mockRepository.Setup(r => r.GetByIdAsync(id))
            .ReturnsAsync(expected);
        
        // Act
        var result = await _service.GetByIdAsync(id);
        
        // Assert
        Assert.NotNull(result);
        Assert.Equal(expected.Id, result.Id);
    }
}
```

## Next Steps

1. Configure your database connection string in `appsettings.json`
2. Create your first domain entity
3. Run migrations
4. Build out your API endpoints
5. Add comprehensive tests

Happy coding! 🚀
