using System.ComponentModel;
using System.Diagnostics;
using System.Globalization;
using System.Text;
using api.Models;

namespace api.Services;

public class ResumeService(
    IConfiguration configuration,
    IWebHostEnvironment environment,
    ILogger<ResumeService> logger)
{
    public async Task<byte[]> GenerateResumeAsync(ResumeContent resumeContent, CancellationToken cancellationToken)
    {
        var templatePath = configuration["ResumeTemplatePath"];
        if (string.IsNullOrWhiteSpace(templatePath))
        {
            templatePath = Path.GetFullPath(Path.Combine(environment.ContentRootPath, "..", "resume_template"));
        }

        if (!Directory.Exists(templatePath))
        {
            throw new DirectoryNotFoundException("The configured resume template directory does not exist.");
        }

        if (!Enum.IsDefined(resumeContent.Style))
        {
            throw new ArgumentException("The selected resume style is not supported.");
        }

        var temporaryDirectory = Directory.CreateTempSubdirectory("dch-resume-");
        try
        {
            CopyFilesRecursively(templatePath, temporaryDirectory.FullName);
            WritePersonalData(temporaryDirectory.FullName, resumeContent);
            WriteSections(temporaryDirectory.FullName, resumeContent);
            ConfigureStyle(temporaryDirectory.FullName, resumeContent.Style);
            return await CompilePdfAsync(temporaryDirectory.FullName, cancellationToken);
        }
        finally
        {
            temporaryDirectory.Delete(recursive: true);
        }
    }

    private static void WritePersonalData(string directory, ResumeContent content)
    {
        var filePath = Path.Combine(directory, "data", "template.tex");
        var template = File.ReadAllText(filePath);
        var values = new Dictionary<string, string>
        {
            ["#NAME#"] = EscapeLatex(content.Name),
            ["#EMAIL#"] = EscapeLatex(content.Coordonate.Email),
            ["#PHONE#"] = EscapeLatex(content.Coordonate.PhoneNumber),
            ["#POSTAL_CODE#"] = EscapeLatex(content.Coordonate.ZipCode),
            ["#CITY#"] = EscapeLatex(content.Coordonate.City),
            ["#WEBSITE#"] = EscapeLatex(content.Coordonate.Website),
            ["#WEBSITE_LABEL#"] = EscapeLatex(content.Coordonate.WebsiteLabel),
            ["#LINKEDIN#"] = EscapeLatex(content.Coordonate.Linkedin),
            ["#GITHUB#"] = EscapeLatex(content.Coordonate.Github),
        };

        foreach (var (marker, value) in values)
        {
            if (!template.Contains(marker, StringComparison.Ordinal))
            {
                throw new InvalidDataException($"The resume data template is missing marker {marker}.");
            }

            template = template.Replace(marker, value, StringComparison.Ordinal);
        }

        File.WriteAllText(filePath, template);
    }

    private static void WriteSections(string directory, ResumeContent content)
    {
        var sectionsDirectory = Path.Combine(directory, "sections");
        File.WriteAllText(Path.Combine(sectionsDirectory, "profile.tex"), RenderProfile(content.Description));
        File.WriteAllText(Path.Combine(sectionsDirectory, "experiences.tex"), RenderExperiences(content.Careers));
        File.WriteAllText(Path.Combine(sectionsDirectory, "education.tex"), RenderEducation(content.Degrees));
        File.WriteAllText(Path.Combine(sectionsDirectory, "projets.tex"), RenderProjects(content.Projects));
        File.WriteAllText(Path.Combine(sectionsDirectory, "skills.tex"), RenderSkills(content.Skills));
        File.WriteAllText(Path.Combine(sectionsDirectory, "certification.tex"), string.Empty);
        File.WriteAllText(Path.Combine(sectionsDirectory, "languages.tex"), string.Empty);
    }

    private static string RenderProfile(string description)
    {
        return string.IsNullOrWhiteSpace(description)
            ? string.Empty
            : $"\\cvsection{{Profil}}{Environment.NewLine}{EscapeLatex(description)}{Environment.NewLine}";
    }

    private static string RenderExperiences(IEnumerable<Career> careers)
    {
        var entries = careers.Select(career =>
            $"\\cvexperience{{{EscapeLatex(career.Name)}}}{{{EscapeLatex(career.Place)}}}" +
            $"{{{FormatDate(career.BeginDate)}}}{{{(career.EndDate.HasValue ? FormatDate(career.EndDate.Value) : "En cours")}}}" +
            $"{{{EscapeLatex(career.Description)}}}");
        return RenderSection("Expériences", entries);
    }

    private static string RenderEducation(IEnumerable<Degree> degrees)
    {
        var entries = degrees.Select(degree =>
            $"\\cveducation{{{EscapeLatex(degree.Name)}}}" +
            $"{{{degree.DateObtained.ToString("yyyy", CultureInfo.InvariantCulture)}}}" +
            $"{{{EscapeLatex(degree.Description)}}}");
        return RenderSection("Formation", entries);
    }

    private static string RenderProjects(IEnumerable<Project> projects)
    {
        var entries = projects.Select(project =>
        {
            var technologies = (project.Tools?.Select(tool => tool.Name) ?? [])
                .Concat(project.Skills?.Select(skill => skill.Name) ?? [])
                .Distinct(StringComparer.OrdinalIgnoreCase);
            var technologiesText = string.Join(", ", technologies);
            return $"\\cvproject{{{EscapeLatex(project.Name)}}}{{}}" +
                $"{{{EscapeLatex(project.Description)}}}{{{EscapeLatex(technologiesText)}}}";
        });
        return RenderSection("Projets", entries);
    }

    private static string RenderSkills(IEnumerable<Skill> skills)
    {
        var entries = skills.Select(skill => $"\\cvskill{{{EscapeLatex(skill.Name)}}}{{}}");
        var body = string.Join(Environment.NewLine, entries);
        return string.IsNullOrWhiteSpace(body)
            ? string.Empty
            : $"\\cvsection{{Compétences}}{Environment.NewLine}\\begin{{cvlist}}{Environment.NewLine}{body}" +
                $"{Environment.NewLine}\\end{{cvlist}}{Environment.NewLine}";
    }

    private static string RenderSection(string title, IEnumerable<string> entries)
    {
        var body = string.Join(Environment.NewLine, entries);
        return string.IsNullOrWhiteSpace(body)
            ? string.Empty
            : $"\\cvsection{{{title}}}{Environment.NewLine}{body}{Environment.NewLine}";
    }

    private static string FormatDate(DateTime date)
    {
        return date.ToString("MM/yyyy", CultureInfo.InvariantCulture);
    }

    private static string EscapeLatex(string? value)
    {
        if (string.IsNullOrEmpty(value))
        {
            return string.Empty;
        }

        var escaped = new StringBuilder(value.Length);
        foreach (var character in value)
        {
            escaped.Append(character switch
            {
                '\\' => "\\textbackslash{}",
                '{' => "\\{",
                '}' => "\\}",
                '$' => "\\$",
                '&' => "\\&",
                '%' => "\\%",
                '#' => "\\#",
                '_' => "\\_",
                '^' => "\\textasciicircum{}",
                '~' => "\\textasciitilde{}",
                '\r' => string.Empty,
                '\n' => "\\par ",
                _ => character.ToString(),
            });
        }

        return escaped.ToString();
    }

    private static void ConfigureStyle(string directory, ResumeStyle style)
    {
        var mainFile = Path.Combine(directory, "main.tex");
        var content = File.ReadAllText(mainFile);
        const string styleMarker = "% RESUME_STYLE";
        if (!content.Contains(styleMarker, StringComparison.Ordinal))
        {
            throw new InvalidDataException("The resume entry point is missing the style marker.");
        }

        var styleCommand = style == ResumeStyle.Styled ? "\\cvstyledtrue" : "\\cvstyledfalse";
        File.WriteAllText(mainFile, content.Replace(styleMarker, styleCommand, StringComparison.Ordinal));
    }

    private async Task<byte[]> CompilePdfAsync(string directory, CancellationToken cancellationToken)
    {
        var startInfo = new ProcessStartInfo
        {
            FileName = "pdflatex",
            WorkingDirectory = directory,
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
            CreateNoWindow = true,
        };
        startInfo.ArgumentList.Add("-no-shell-escape");
        startInfo.ArgumentList.Add("-interaction=nonstopmode");
        startInfo.ArgumentList.Add("-halt-on-error");
        startInfo.ArgumentList.Add("-output-directory");
        startInfo.ArgumentList.Add(directory);
        startInfo.ArgumentList.Add("main.tex");

        using var process = new Process { StartInfo = startInfo };
        try
        {
            if (!process.Start())
            {
                throw new InvalidOperationException("Unable to start the LaTeX compiler.");
            }
        }
        catch (Win32Exception exception)
        {
            throw new InvalidOperationException("pdflatex must be installed and available on PATH.", exception);
        }

        var standardOutput = process.StandardOutput.ReadToEndAsync(cancellationToken);
        var standardError = process.StandardError.ReadToEndAsync(cancellationToken);
        using var timeout = CancellationTokenSource.CreateLinkedTokenSource(cancellationToken);
        timeout.CancelAfter(TimeSpan.FromSeconds(60));

        try
        {
            await process.WaitForExitAsync(timeout.Token);
        }
        catch (OperationCanceledException)
        {
            if (!process.HasExited)
            {
                process.Kill(entireProcessTree: true);
            }

            throw;
        }

        var output = await standardOutput;
        var error = await standardError;
        if (process.ExitCode != 0)
        {
            logger.LogError("LaTeX compilation failed with exit code {ExitCode}. Output: {Output} {Error}",
                process.ExitCode, output, error);
            throw new InvalidOperationException("The LaTeX compiler failed to generate the CV.");
        }

        var pdfPath = Path.Combine(directory, "main.pdf");
        if (!File.Exists(pdfPath))
        {
            throw new InvalidOperationException("The LaTeX compiler did not produce a PDF.");
        }

        return await File.ReadAllBytesAsync(pdfPath, cancellationToken);
    }

    private static void CopyFilesRecursively(string sourcePath, string targetPath)
    {
        foreach (var directory in Directory.GetDirectories(sourcePath, "*", SearchOption.AllDirectories))
        {
            Directory.CreateDirectory(Path.Combine(targetPath, Path.GetRelativePath(sourcePath, directory)));
        }

        foreach (var file in Directory.GetFiles(sourcePath, "*", SearchOption.AllDirectories))
        {
            var targetFile = Path.Combine(targetPath, Path.GetRelativePath(sourcePath, file));
            File.Copy(file, targetFile, overwrite: true);
        }
    }
}
