using api.Models;
using api.Services;
using api.Exceptions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ToolController(ToolService _toolService) : ControllerBase
    {
        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            try
            {
                List<Tool> tools = await _toolService.GetAll();
                return Ok(tools);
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
                Tool tool = await _toolService.GetById(id);
                return Ok(tool);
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
        public async Task<IActionResult> Create([FromBody] Tool newTool)
        {
            try
            {
                await _toolService.Create(newTool);
                return Ok(newTool);
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpPut("{id}")]
        [Authorize(Roles = "portfolio-admin")]
        public async Task<IActionResult> Update(string id, [FromBody] Tool tool)
        {
            try
            {
                await _toolService.Update(id, tool);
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
                await _toolService.Delete(id);
                return Ok();
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }
    }
}