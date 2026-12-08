using api.Models;
using api.Services;
using api.Exceptions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SkillController(SkillService _skilLService) : ControllerBase
    {
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                List<Skill> skills = await _skilLService.GetAll();
                return Ok(skills);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }

        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(string id)
        {
            try
            {
                Skill skill = await _skilLService.GetById(id);
                return Ok(skill);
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
        public async Task<IActionResult> Create([FromBody] Skill newSkill)
        {
            try
            {
                await _skilLService.Create(newSkill);
                return Ok(newSkill);
            }
            catch (ExceptionItemAlreadyExist e)
            {
                return BadRequest(e.Message);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "portfolio-admin")]
        public async Task<IActionResult> Update(string id, [FromBody] Skill skill)
        {
            try
            {
                await _skilLService.Update(id, skill);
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
                await _skilLService.Delete(id);
                return Ok();
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }
    }
}