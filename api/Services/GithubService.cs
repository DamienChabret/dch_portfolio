using System.Net.Http.Headers;
using System.Text.Json;
using api.Dto;
using api.Models;

namespace api.Services;

public class GithubService
{
    private readonly ProjectService _projectService;
    private readonly IConfiguration _config;
    private readonly IHttpClientFactory _httpClientFactory;
    private const string RepositoryTopic = "Portfolio"; // Topic à récupérer

    public GithubService(
        IConfiguration config,
        ProjectService projectService,
        IHttpClientFactory httpClientFactory)
    {
        this._projectService = projectService;
        this._config = config;
        this._httpClientFactory = httpClientFactory;
    }

    /// <summary>
    /// Synchronise les projets github en base de données.
    /// </summary>
    /// <returns> On retourne la liste des projets pour informer l'utilisateur des différents projets importés. </returns>
    public async Task<Project[]> SynchronizeProjects()
    {
        GithubRepositoryDto[] githubRepositories = await this.GetProjectsFromGithub();
        GithubRepositoryDto[] portfolioRepositories = githubRepositories
            .Where(githubRepo => githubRepo.Topics.Contains(RepositoryTopic, StringComparer.OrdinalIgnoreCase))
            .ToArray();
        if (portfolioRepositories.Any(repository => repository.Name.Length > 50))
        {
            throw new InvalidDataException("A GitHub repository name exceeds the 50-character project name limit.");
        }

        var imported = new List<Project>();
        foreach (var repository in portfolioRepositories)
        {
            if (await _projectService.ExistsByGithubLink(repository.Url))
            {
                continue;
            }

            var project = new Project
            {
                Name = repository.Name,
                Description = repository.Description ?? string.Empty,
                GithubLink = repository.Url,
            };
            await _projectService.Create(project);
            imported.Add(project);
        }

        return imported.ToArray();
    }

    private async Task<GithubRepositoryDto[]> GetProjectsFromGithub()
    {
        var githubToken = _config["GithubToken"];
        if (string.IsNullOrWhiteSpace(githubToken))
        {
            throw new InvalidOperationException("The GitHub API token is not configured.");
        }

        using var request = new HttpRequestMessage(HttpMethod.Get, "https://api.github.com/user/repos");
        request.Headers.TryAddWithoutValidation("X-GitHub-Api-Version", "2026-03-10");
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", githubToken);
        request.Headers.UserAgent.Add(new ProductInfoHeaderValue("dch-portfolio", "1.0"));

        using var response = await _httpClientFactory.CreateClient().SendAsync(request);
        response.EnsureSuccessStatusCode();
        var content = await response.Content.ReadAsStringAsync();
        return JsonSerializer.Deserialize<GithubRepositoryDto[]>(content)
            ?? throw new JsonException("GitHub returned an empty repository response.");
    }
}