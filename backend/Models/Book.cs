using System.ComponentModel.DataAnnotations;

namespace backend.Models;

// Model class representing a book in the database
public class Book
{
    [Key] // Primary key for the book
    public int BookID { get; set; }
    public string Title { get; set; } = string.Empty; // Book title
    public string Author { get; set; } = string.Empty; // Book author
    public string Publisher { get; set; } = string.Empty; // Book publisher
    public string ISBN { get; set; } = string.Empty; // Book ISBN
    public string Classification { get; set; } = string.Empty; // Book classification
    public string Category { get; set; } = string.Empty; // Book category
    public int PageCount { get; set; } // Number of pages
    public decimal Price { get; set; } // Book price
}