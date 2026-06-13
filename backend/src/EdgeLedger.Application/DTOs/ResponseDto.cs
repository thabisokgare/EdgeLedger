namespace EdgeLedger.Application.DTOs;

/// <summary>
/// Data Transfer Object for API responses
/// </summary>
public class ResponseDto<T>
{
    public bool Success { get; set; }
    public string? Message { get; set; }
    public T? Data { get; set; }

    public ResponseDto(bool success, T? data = default, string? message = null)
    {
        Success = success;
        Data = data;
        Message = message;
    }
}
