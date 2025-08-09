namespace APIBadWords.Models
{
    public class Comment
    {
        public int Id { get; set; }
        public string Texto { get; set; }
        public DateTime FechaRegistro { get; set; } = DateTime.Now;
    }
}