using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using GraziosoSalvare.Data;

namespace GraziosoSalvare.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AnimalController : ControllerBase
    {
        private readonly GSDbContext _context;
        private readonly ILogger<AnimalController> _logger;
        
        public AnimalController(GSDbContext context, ILogger<AnimalController> logger)
        {
            _context = context;
            _logger = logger;
        }

        [HttpGet]
        [Route("animals")]
        public IActionResult GetAnimals()
        {
            _logger.LogInformation("GetAnimals");
            return Ok(_context.Animals.ToList());
        }
    }
}
