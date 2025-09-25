using Microsoft.AspNetCore.Mvc;
using StreamingAPI.Models;
using System.Runtime.CompilerServices;
using System.Text.Json;

namespace StreamingAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DataController : ControllerBase
{
    private readonly ILogger<DataController> _logger;

    public DataController(ILogger<DataController> logger)
    {
        _logger = logger;
    }

    [HttpGet("stream")]
    public async IAsyncEnumerable<DataItem> GetStreamingData(
        [FromQuery] int count = 1000,
        [FromQuery] int delay = 100,
        [EnumeratorCancellation] CancellationToken cancellationToken = default)
    {
        _logger.LogInformation("Starting to stream {Count} items with {Delay}ms delay", count, delay);

        var random = new Random();
        var names = new[] { "Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta", "Eta", "Theta", "Iota", "Kappa" };

        for (int i = 1; i <= count; i++)
        {
            if (cancellationToken.IsCancellationRequested)
            {
                _logger.LogInformation("Streaming cancelled at item {ItemNumber}", i);
                yield break;
            }

            yield return new DataItem
            {
                Id = i,
                Name = $"{names[random.Next(names.Length)]}-{i:D4}",
                Value = Math.Round(random.NextDouble() * 1000, 2)
            };

            // Add delay to simulate processing time
            if (delay > 0)
            {
                await Task.Delay(delay, cancellationToken);
            }
        }

        _logger.LogInformation("Finished streaming {Count} items", count);
    }

    [HttpGet("stream-json")]
    public async Task StreamJsonData(
        [FromQuery] int count = 1000,
        [FromQuery] int delay = 100,
        CancellationToken cancellationToken = default)
    {
        Response.ContentType = "application/json";
        
        // Set headers for streaming
        Response.Headers.Add("Cache-Control", "no-cache");
        Response.Headers.Add("Connection", "keep-alive");

        _logger.LogInformation("Starting JSON streaming of {Count} items", count);

        var random = new Random();
        var names = new[] { "Alpha", "Beta", "Gamma", "Delta", "Epsilon", "Zeta", "Eta", "Theta", "Iota", "Kappa" };
        
        await Response.WriteAsync("[", cancellationToken);
        
        for (int i = 1; i <= count; i++)
        {
            if (cancellationToken.IsCancellationRequested)
                break;

            var item = new DataItem
            {
                Id = i,
                Name = $"{names[random.Next(names.Length)]}-{i:D4}",
                Value = Math.Round(random.NextDouble() * 1000, 2)
            };

            var json = JsonSerializer.Serialize(item);
            
            if (i > 1)
                await Response.WriteAsync(",", cancellationToken);
            
            await Response.WriteAsync(json, cancellationToken);
            await Response.Body.FlushAsync(cancellationToken);

            if (delay > 0)
                await Task.Delay(delay, cancellationToken);
        }

        await Response.WriteAsync("]", cancellationToken);
        _logger.LogInformation("Finished JSON streaming");
    }
}