using System.Net;
using System.Net.Mail;
using api.Models;

namespace api.Services;

public class ContactService(IConfiguration configuration)
{
    public async Task SendAsync(ContactMessage contactMessage, CancellationToken cancellationToken)
    {
        var host = configuration["Smtp:Host"];
        var recipient = configuration["Contact:Recipient"];
        var sender = configuration["Smtp:Sender"];
        var portValue = configuration["Smtp:Port"];

        if (string.IsNullOrWhiteSpace(host)
            || string.IsNullOrWhiteSpace(recipient)
            || string.IsNullOrWhiteSpace(sender)
            || !int.TryParse(portValue, out var port)
            || port is < 1 or > 65535)
        {
            throw new InvalidOperationException("SMTP host, sender, recipient, and port must be configured.");
        }

        using var message = new MailMessage(sender, recipient)
        {
            Subject = contactMessage.Subject,
            Body = $"De : {contactMessage.Identity} <{contactMessage.Email}>\n\n{contactMessage.Message}",
            IsBodyHtml = false,
        };
        message.ReplyToList.Add(new MailAddress(contactMessage.Email, contactMessage.Identity));

        using var client = new SmtpClient(host, port)
        {
            EnableSsl = !bool.TryParse(configuration["Smtp:EnableSsl"], out var enableSsl) || enableSsl,
            DeliveryMethod = SmtpDeliveryMethod.Network,
            Timeout = 15000,
        };

        var username = configuration["Smtp:Username"];
        var password = configuration["Smtp:Password"];
        if (!string.IsNullOrWhiteSpace(username))
        {
            client.Credentials = new NetworkCredential(username, password);
        }

        await client.SendMailAsync(message, cancellationToken);
    }
}
