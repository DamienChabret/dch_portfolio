using api.Data;
using api.Exceptions;
using api.Models;
using Microsoft.AspNetCore.Connections.Features;
using Microsoft.EntityFrameworkCore;

namespace api.Services
{
    public class ProjectService(ApiDbContext _apiDbContext) : IBaseServiceInterface<Project>
    {
        public async Task<List<Project>> GetAll()
        {
            return await _apiDbContext.Projects
                .Include(project => project.Tools)
                .Include(project => project.Skills)
                .ToListAsync();
        }

        public async Task<Project> GetById(string idEntity)
        {
            Project project = await _apiDbContext.Projects
                .Include(item => item.Tools)
                .Include(item => item.Skills)
                .FirstOrDefaultAsync(x => x.Id == Guid.Parse(idEntity));
            return project ?? throw new ExceptionItemNotFound("Project not found");
        }

        public async Task Create(Project entity)
        {
            if (entity.Id == Guid.Empty)
                entity.Id = Guid.NewGuid();

            Validate(entity);

            await _apiDbContext.Projects.AddAsync(entity);
            await _apiDbContext.SaveChangesAsync();
        }

        public async Task Update(string idEntity, Project entity)
        {
            Project existing = await _apiDbContext.Projects
                .Include(project => project.Tools)
                .Include(project => project.Skills)
                .FirstOrDefaultAsync(project => project.Id == Guid.Parse(idEntity))
                ?? throw new ExceptionItemNotFound("Project not found");

            Validate(entity);
            entity.Id = existing.Id;
            _apiDbContext.Entry(existing).CurrentValues.SetValues(entity);
            var toolIds = entity.Tools?.Select(item => item.Id).ToArray() ?? [];
            var skillIds = entity.Skills?.Select(item => item.Id).ToArray() ?? [];
            existing.Tools = await _apiDbContext.Tools
                .Where(tool => toolIds.Contains(tool.Id))
                .ToListAsync();
            existing.Skills = await _apiDbContext.Skills
                .Where(skill => skillIds.Contains(skill.Id))
                .ToListAsync();
            await _apiDbContext.SaveChangesAsync();
        }

        public async Task Delete(string idEntity)
        {
            Project project = await GetById(idEntity);
            _apiDbContext.Remove(project);
            await _apiDbContext.SaveChangesAsync();
        }

        public Task<bool> ExistsByGithubLink(string githubLink)
        {
            return _apiDbContext.Projects.AnyAsync(project => project.GithubLink == githubLink);
        }

        private static void Validate(Project project)
        {
            if (string.IsNullOrWhiteSpace(project.Name) || project.Name.Length > 50)
                throw new ArgumentException("Project name is required and must be at most 50 characters.");
            if (string.IsNullOrWhiteSpace(project.Description) || project.Description.Length > 1000)
                throw new ArgumentException("Project description is required and must be at most 1000 characters.");
            if (project.ShortDescription?.Length > 100)
                throw new ArgumentException("Project short description must be at most 100 characters.");
            if (!string.IsNullOrWhiteSpace(project.GithubLink))
            {
                if (!Uri.TryCreate(project.GithubLink, UriKind.Absolute, out var githubUri)
                    || githubUri.Scheme is not ("http" or "https"))
                {
                    throw new ArgumentException("Project GitHub link must be an absolute HTTP(S) URL.");
                }
            }
            if (project.Images is null || project.Images.Any(image =>
                    string.IsNullOrWhiteSpace(image)
                    || !Uri.TryCreate(image, UriKind.Absolute, out var imageUri)
                    || imageUri.Scheme is not ("http" or "https")))
            {
                throw new ArgumentException("Project images must be absolute HTTP(S) URLs.");
            }
        }
    }
}