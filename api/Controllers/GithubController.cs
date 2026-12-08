using api.Models;
using api.Services;
using api.Exceptions;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class GithubController(GithubService _githubService, ILogger<GithubController> _logger) : ControllerBase
    {
        [HttpPost("synchronize")]
        [Authorize(Roles = "portfolio-admin")]
        public async Task<IActionResult> SynchronizeProjects()
        {
            try
            {
                return Ok(await _githubService.SynchronizeProjects());
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "GitHub project synchronization failed.");
                return Problem(
                    title: "La synchronisation GitHub a échoué.",
                    statusCode: StatusCodes.Status502BadGateway);
            }
        }
    }
}