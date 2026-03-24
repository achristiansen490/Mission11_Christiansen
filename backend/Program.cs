using Microsoft.EntityFrameworkCore;
using backend.Models;

// Main entry point for the ASP.NET Core web application
var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();

// Configure CORS to allow requests from the frontend
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.AllowAnyOrigin().AllowAnyHeader().AllowAnyMethod();
    });
});

// Add Entity Framework Core with SQLite database context
builder.Services.AddDbContext<BookstoreContext>(options =>
    options.UseSqlite("Data Source=../Bookstore.sqlite"));

var app = builder.Build();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors();

// API endpoint to get paginated and sorted books
app.MapGet("/books", async (BookstoreContext db, int page = 1, int pageSize = 5, string sortBy = "") =>
{
    var query = db.Books.AsQueryable();
    if (!string.IsNullOrEmpty(sortBy) && sortBy == "Title")
    {
        query = query.OrderBy(b => b.Title);
    }
    var books = await query.Skip((page - 1) * pageSize).Take(pageSize).ToListAsync();
    var total = await db.Books.CountAsync();
    return new { books, total, page, pageSize };
});

// Weather forecast endpoint (default template, can be removed)
var summaries = new[]
{
    "Freezing", "Bracing", "Chilly", "Cool", "Mild", "Warm", "Balmy", "Hot", "Sweltering", "Scorching"
};

app.MapGet("/weatherforecast", () =>
{
    var forecast =  Enumerable.Range(1, 5).Select(index =>
        new WeatherForecast
        (
            DateOnly.FromDateTime(DateTime.Now.AddDays(index)),
            Random.Shared.Next(-20, 55),
            summaries[Random.Shared.Next(summaries.Length)]
        ))
        .ToArray();
    return forecast;
})
.WithName("GetWeatherForecast");

app.Run();

// Record for weather forecast data
record WeatherForecast(DateOnly Date, int TemperatureC, string? Summary)
{
    public int TemperatureF => 32 + (int)(TemperatureC / 0.5556);
}
