using api.Models;
using api.Services;
using Microsoft.AspNetCore.Mvc;

namespace api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ContactController(ContactService contactService, ILogger<ContactController> logger) : ControllerBase
{
    [HttpPost]
    public async Task<IActionResult> Send([FromBody] ContactMessage contactMessage, CancellationToken cancellationToken)
    {
        try
        {
            await contactService.SendAsync(contactMessage, cancellationToken);
            return Accepted();
        }
        catch (InvalidOperationException exception)
        {
            logger.LogError(exception, "Contact email delivery is not configured.");
            return Problem(
                title: "L'envoi du message n'est pas configuré.",
                statusCode: StatusCodes.Status503ServiceUnavailable);
        }
        catch (Exception exception)
        {
            logger.LogError(exception, "Contact email delivery failed.");
            return Problem(
                title: "Impossible d'envoyer le message pour le moment.",
                statusCode: StatusCodes.Status503ServiceUnavailable);
        }
    }
}
