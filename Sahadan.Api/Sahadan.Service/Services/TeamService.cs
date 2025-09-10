using AutoMapper;
using Sahadan.Core.DTOs;
using Sahadan.Core.Exceptions;
using Sahadan.Core.Models;
using Sahadan.Core.Repositories;
using Sahadan.Core.Services;

namespace Sahadan.Service.Services
{
    public class TeamService : ITeamService
    {
        private readonly ITeamRepository _teamRepository;
        private readonly ILeagueRepository _leagueRepository;
        private readonly IMapper _mapper;

        public TeamService(ITeamRepository teamRepository, ILeagueRepository leagueRepository, IMapper mapper)
        {
            _teamRepository = teamRepository;
            _leagueRepository = leagueRepository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<TeamDto>> GetAllTeamAsync()
        {
            var teams = await _teamRepository.GetAllWithPlayersAsync();
            return _mapper.Map<IEnumerable<TeamDto>>(teams);
        }

        public async Task<IEnumerable<TeamDtoWithoutPlayers>> GetAllOnlyTeamsAsync()
        {
            var teams = await _teamRepository.GetAllTeamWithoutPlayersAsync();
            return _mapper.Map<IEnumerable<TeamDtoWithoutPlayers>>(teams);
        }

        public async Task<TeamDto> GetByIdAsync(int id)
        {
            var team = await _teamRepository.GetTeamWithPlayersAsync(id);
            return _mapper.Map<TeamDto>(team);
        }

        public async Task<TeamDtoWithoutPlayers> GetByIdWithoutPlayersAsync(int id)
        {
            var team = await _teamRepository.GetByIdWithoutPlayersRepoAsync(id);
            return _mapper.Map<TeamDtoWithoutPlayers>(team);
        }

        public async Task CreateAsync(CreateTeamDto dto)
        {
            var leagueExists = await _leagueRepository.ExistsAsync(dto.LeagueId);
            if (!leagueExists)
                throw new ValidationException("League not found.");

            var team = _mapper.Map<Team>(dto);
            await _teamRepository.AddAsync(team);
            await _teamRepository.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var team= await _teamRepository.GetByIdAsync(id);
            if (team == null)
                throw new ValidationException("Team not found");

            // Resim varsa sil
            if (!string.IsNullOrEmpty(team.ImagePath))
            {
                var imagePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", team.ImagePath.TrimStart('/'));

                if (File.Exists(imagePath))
                {
                    File.Delete(imagePath);
                }
            }

            await _teamRepository.Remove(team);
            await _teamRepository.SaveChangesAsync();
        }

    }
}
