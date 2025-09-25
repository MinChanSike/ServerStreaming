var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.PropertyNamingPolicy = null; // Keep PascalCase
        options.JsonSerializerOptions.WriteIndented = false; // Minimize JSON for streaming
    });

// Add CORS policy for Next.js client
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowNextJS", policy =>
    {
        policy.WithOrigins("http://localhost:3000", "https://localhost:3000")
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials();
    });
});

 
 
var app = builder.Build();

 
app.UseHttpsRedirection();

// Enable CORS
app.UseCors("AllowNextJS");

app.UseAuthorization();

app.MapControllers();

app.Run();
