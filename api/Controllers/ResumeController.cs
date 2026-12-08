using api.Models;
using api.Services;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ResumeController(
    ResumeService resumeService,
    ILogger<ResumeController> logger) : ControllerBase
{
    [HttpPost("generate")]
    [Authorize(Roles = "portfolio-admin")]
    [Produces("application/pdf")]
    public async Task<IActionResult> GenerateResume(
        [FromBody] ResumeContent resumeContent,
        CancellationToken cancellationToken)
    {
        try
        {
            var pdf = await resumeService.GenerateResumeAsync(resumeContent, cancellationToken);
            return File(pdf, "application/pdf", $"cv-{resumeContent.Style.ToString().ToLowerInvariant()}.pdf");
        }
        catch (ArgumentException exception)
        {
            return BadRequest(exception.Message);
        }
        catch (OperationCanceledException) when (cancellationToken.IsCancellationRequested)
        {
            throw;
        }
        catch (OperationCanceledException exception)
        {
            logger.LogError(exception, "Resume compilation timed out.");
            return Problem(
                title: "La génération du CV a dépassé le délai autorisé.",
                statusCode: StatusCodes.Status504GatewayTimeout);
        }
        catch (Exception exception) when (exception is DirectoryNotFoundException or FileNotFoundException or InvalidOperationException)
        {
            logger.LogError(exception, "Resume generation is unavailable.");
            return Problem(
                title: "La génération du CV est indisponible.",
                statusCode: StatusCodes.Status503ServiceUnavailable);
        }
        catch (Exception exception)
        {
            logger.LogError(exception, "Resume generation failed.");
            return Problem(
                title: "La génération du CV a échoué.",
                statusCode: StatusCodes.Status500InternalServerError);
        }
    }
}