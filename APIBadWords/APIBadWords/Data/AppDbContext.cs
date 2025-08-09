using Microsoft.EntityFrameworkCore;
using APIBadWords.Models;

namespace APIBadWords.Data
{
    public class AppDbContext : DbContext
    {
        public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

        public DbSet<Comment> Comentarios { get; set; }
    }
}
