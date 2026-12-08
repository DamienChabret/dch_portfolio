using api.Data;
using api.Exceptions;
using api.Models;
using Microsoft.EntityFrameworkCore;

namespace api.Services
{
    public class CareerService(ApiDbContext _apiDbContext) : IBaseServiceInterface<Career>
    {
        public async Task<Career> GetById(string idEntity)
        {
            Career career = await _apiDbContext.Careers
                .Include(item => item.Tools)
                .Include(item => item.Skills)
                .FirstOrDefaultAsync(x => x.Id == Guid.Parse(idEntity));
            return career ?? throw new ExceptionItemNotFound("Career entity not found");
        }

        public async Task<List<Career>> GetAll()
        {
            return await _apiDbContext.Careers
                .Include(item => item.Tools)
                .Include(item => item.Skills)
                .ToListAsync();
        }

        public async Task Create(Career entity)
        {
            if (entity.Id == Guid.Empty)
                entity.Id = Guid.NewGuid();

            await _apiDbContext.Careers.AddAsync(entity);
            await _apiDbContext.SaveChangesAsync();
        }

        public async Task Update(string idEntity, Career entity)
        {
            Career existing = await _apiDbContext.Careers
                .Include(career => career.Tools)
                .Include(career => career.Skills)
                .FirstOrDefaultAsync(career => career.Id == Guid.Parse(idEntity))
                ?? throw new ExceptionItemNotFound("Career entity not found");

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
            Career career = await GetById(idEntity);
            _apiDbContext.Remove(career);
            await _apiDbContext.SaveChangesAsync();
        }
    }
}