# EdgeLedger Backend - Clean Architecture

This is a C# ASP.NET Core backend project following Clean Architecture principles.

## Project Structure

```
backend/
├── src/
│   ├── EdgeLedger.Domain/           # Core business logic (entities, interfaces)
│   │   ├── Entities/                # Domain entities
│   │   ├── Interfaces/              # Domain interfaces (repositories, etc.)
│   │   └── Enums/                   # Domain enums
│   ├── EdgeLedger.Application/      # Business logic (services, DTOs, use cases)
│   │   ├── Services/                # Application services
│   │   ├── DTOs/                    # Data Transfer Objects
│   │   └── Interfaces/              # Application interfaces
│   ├── EdgeLedger.Infrastructure/   # External concerns (database, APIs, etc.)
│   │   ├── Data/                    # Database context and migrations
│   │   ├── Repositories/            # Repository implementations
│   │   └── Services/                # External service implementations
│   └── EdgeLedger.API/              # Web API (controllers, middlewares)
│       ├── Controllers/             # API endpoints
│       ├── Middlewares/             # Request/response middlewares
│       ├── Program.cs               # Application entry point
│       └── appsettings.json         # Configuration
├── tests/
│   └── EdgeLedger.Tests/            # Unit and integration tests
└── EdgeLedger.sln                   # Solution file
```

## Layer Responsibilities

### Domain Layer (EdgeLedger.Domain)
- Contains core business entities and logic
- Has no external dependencies
- Defines repository interfaces
- Independent of databases, frameworks, and external libraries

### Application Layer (EdgeLedger.Application)
- Implements business use cases
- Contains service interfaces and implementations
- Defines DTOs for API communication
- Depends only on Domain layer

### Infrastructure Layer (EdgeLedger.Infrastructure)
- Implements data access (repositories, database context)
- Implements external services
- Contains database migrations
- Depends on Domain and Application layers

### API Layer (EdgeLedger.API)
- ASP.NET Core Web API
- Contains controllers and middlewares
- Handles HTTP requests and responses
- Depends on all other layers

## Getting Started

### Prerequisites
- .NET 8.0 SDK or later
- SQL Server LocalDB (for development)
- Visual Studio 2022 or VS Code with C# extension

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Restore NuGet packages:
```bash
dotnet restore
```

3. Build the solution:
```bash
dotnet build
```

### Running the Application

From the `backend` directory:

```bash
dotnet run --project src/EdgeLedger.API
```

The API will be available at `https://localhost:5001` and Swagger UI at `https://localhost:5001/swagger`

### Running Tests

```bash
dotnet test tests/EdgeLedger.Tests/EdgeLedger.Tests.csproj
```

## Project Dependencies

- **ASP.NET Core 8.0**: Web framework
- **Entity Framework Core 8.0**: ORM for database access
- **Swashbuckle**: Swagger/OpenAPI documentation
- **xUnit**: Testing framework
- **Moq**: Mocking library for tests

## Best Practices

### Domain Layer
- Keep entities simple and focused on business logic
- Use interfaces to define contracts
- Avoid external dependencies

### Application Layer
- Use DTOs for API contracts (don't expose entities)
- Implement business logic in services
- Use dependency injection for loose coupling

### Infrastructure Layer
- Implement repository pattern
- Handle all database concerns
- Implement unit of work pattern

### API Layer
- Keep controllers thin (delegate to services)
- Use middleware for cross-cutting concerns
- Implement proper error handling

## Adding a New Feature

1. **Define Entity** in `EdgeLedger.Domain/Entities/`
2. **Define Interfaces** in `EdgeLedger.Domain/Interfaces/`
3. **Create DTOs** in `EdgeLedger.Application/DTOs/`
4. **Implement Service** in `EdgeLedger.Application/Services/`
5. **Implement Repository** in `EdgeLedger.Infrastructure/Repositories/`
6. **Create Controller** in `EdgeLedger.API/Controllers/`
7. **Add Tests** in `EdgeLedger.Tests/`

## Resources

- [Clean Architecture by Robert C. Martin](https://blog.cleancoder.com/uncle-bob/2012/08/13/the-clean-architecture.html)
- [ASP.NET Core Documentation](https://docs.microsoft.com/en-us/aspnet/core)
- [Entity Framework Core Documentation](https://docs.microsoft.com/en-us/ef/core)

## License

This project is part of EdgeLedger.
