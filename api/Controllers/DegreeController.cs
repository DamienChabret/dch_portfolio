using api.Models;
using api.Services;
using api.Exceptions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class DegreeController(DegreeService _degreeService) : ControllerBase
    {
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            List<Degree> degrees = await _degreeService.GetAll();
            return Ok(degrees);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(string id)
        {
            try
            {
                Degree degree = await _degreeService.GetById(id);
                return Ok(degree);
            }
            catch (ExceptionItemNotFound e)
            {
                return NotFound(e.Message);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpPost]
        [Authorize(Roles = "portfolio-admin")]
        public async Task<IActionResult> Create([FromBody] Degree newDegree)
        {
            try
            {
                await _degreeService.Create(newDegree);
                return Ok(newDegree);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "portfolio-admin")]
        public async Task<IActionResult> Update(string id, [FromBody] Degree degree)
        {
            try
            {
                await _degreeService.Update(id, degree);
                return NoContent();
            }
            catch (ExceptionItemNotFound e)
            {
                return NotFound(e.Message);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpDelete("{id}")]
        [Authorize(Roles = "portfolio-admin")]
        public async Task<IActionResult> Delete(string id)
        {
            try
            {
                await _degreeService.Delete(id);
                return Ok();
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }
    }
}