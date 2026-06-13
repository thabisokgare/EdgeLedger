namespace EdgeLedger.Application.Interfaces;

/// <summary>
/// Interface for unit of work pattern
/// </summary>
public interface IUnitOfWork
{
    Task<int> SaveChangesAsync();
    Task BeginTransactionAsync();
    Task CommitTransactionAsync();
    Task RollbackTransactionAsync();
}
