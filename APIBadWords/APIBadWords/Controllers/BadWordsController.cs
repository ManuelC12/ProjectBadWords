using APIBadWords.Data;
using APIBadWords.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace APIBadWords.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BadWordsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BadWordsController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("PostComment")]
        public async Task<IActionResult> PostComentario([FromBody] Comment comment)
        {
            var response = new
            {
                status = "",
                Content = "",
                Info = ""
            };

            try
            {
                var contieneMalaPalabra = BadWordsList.Words
                    .Any(w => comment.Texto.Contains(w, StringComparison.OrdinalIgnoreCase));

                if (contieneMalaPalabra)
                {
                    response = new
                    {
                        status = "error",
                        Content = "",
                        Info = "Comentario contiene lenguaje inapropiado"
                    };
                    return Ok(response);
                }

                _context.Comentarios.Add(comment);
                await _context.SaveChangesAsync();
                var comentario = comment.ToString();

                response = new
                {
                    status = "success",
                    Content = comentario!,
                    Info = "Comentario guardado correctamente"
                };
                return Ok(response);
            }
            catch (Exception ex)
            {
                // Retorna un error 500 con mensaje estándar
                return StatusCode(500, new { mensaje = $"Error interno del servidor: {ex.Message}" });
            }
        }


        [HttpGet("GetCoemments")]
        public async Task<IActionResult> GetComentarios()
        {
            var comentarios = await _context.Comentarios.ToListAsync();
            return Ok(comentarios);
        }
    }
}
