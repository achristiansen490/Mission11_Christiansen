using Microsoft.EntityFrameworkCore;

namespace backend.Models;

// Database context class for Entity Framework Core, manages database connections and operations
public class BookstoreContext : DbContext
{
    public BookstoreContext(DbContextOptions<BookstoreContext> options) : base(options) { }

    // DbSet representing the Books table in the database
    public DbSet<Book> Books { get; set; }
}