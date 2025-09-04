using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend_plano_de_mix.Models;

namespace backend_plano_de_mix.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ShoppingsController : ControllerBase
    {
        private readonly PlanoDeMixContext _context;

        public ShoppingsController(PlanoDeMixContext context)
        {
            _context = context;
        }

        // GET: api/Shoppings
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Shopping>>> GetShoppings()
        {
            return await _context.Shoppings.ToListAsync();
        }

        // GET: api/Shoppings/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Shopping>> GetShopping(int id)
        {
            var shopping = await _context.Shoppings.FindAsync(id);

            if (shopping == null)
            {
                return NotFound();
            }

            return shopping;
        }

        // PUT: api/Shoppings/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutShopping(int id, Shopping shopping)
        {
            if (id != shopping.ID_Shopping)
            {
                return BadRequest();
            }

            _context.Entry(shopping).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ShoppingExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Shoppings
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPost]
        public async Task<ActionResult<Shopping>> PostShopping(Shopping shopping)
        {
            _context.Shoppings.Add(shopping);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetShopping", new { id = shopping.ID_Shopping }, shopping);
        }

        // DELETE: api/Shoppings/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteShopping(int id)
        {
            var shopping = await _context.Shoppings.FindAsync(id);
            if (shopping == null)
            {
                return NotFound();
            }

            _context.Shoppings.Remove(shopping);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool ShoppingExists(int id)
        {
            return _context.Shoppings.Any(e => e.ID_Shopping == id);
        }
    }
}
