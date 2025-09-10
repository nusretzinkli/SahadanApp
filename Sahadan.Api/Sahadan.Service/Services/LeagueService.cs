using AutoMapper;
using Sahadan.Core.DTOs;
using Sahadan.Core.Models;
using Sahadan.Core.Repositories;
using Sahadan.Core.Services;
using System.ComponentModel.DataAnnotations;

namespace Sahadan.Service.Services
{
    public class LeagueService : ILeagueService
    {
        private readonly ILeagueRepository _leagueRepository;
        private readonly IMapper _mapper;

        public LeagueService(ILeagueRepository leagueRepository, IMapper mapper)
        {
            _leagueRepository = leagueRepository;
            _mapper = mapper;
        }

        public async Task<LeagueDto> GetAllLeagueByIdAsync(int leagueId)
        {
            var league = await _leagueRepository.GetAllLeagueByIdRepoAsync(leagueId);
            return _mapper.Map<LeagueDto>(league);
        }

        public async Task<LeagueWithTeamsOnlyDto> GetAllByIdLeagueWithoutPlayersAsync(int leagueId)
        {
            var league = await _leagueRepository.GetAllByIdLeagueWithoutPlayersRepoAsync(leagueId);
            return _mapper.Map<LeagueWithTeamsOnlyDto>(league);
        }

        public async Task<IEnumerable<LeagueDto>> GetAllLeagueAsync()
        {
            var leagues = await _leagueRepository.GetAllLeagueRepoAsync();
            return _mapper.Map<IEnumerable<LeagueDto>>(leagues);
        }


        public async Task<IEnumerable<LeagueWithTeamsOnlyDto>> GetAllLeagueWithoutPlayersAsync()
        {
            var leagues = await _leagueRepository.GetAllLeagueWithoutPlayersRepoAsync();
            return _mapper.Map<IEnumerable<LeagueWithTeamsOnlyDto>>(leagues);
        }


        public async Task<LeagueWithTeamsOnlyDto> GetByIdAsync(int id)
        {
            var league = await _leagueRepository.GetLeagueByIdWithTeamsAsync(id);
            return _mapper.Map<LeagueWithTeamsOnlyDto>(league);

        }

        public async Task CreateAsync(CreateLeagueDto dto)
        {
            var league = _mapper.Map<League>(dto);
            await _leagueRepository.AddAsync(league);
            await _leagueRepository.SaveChangesAsync();
        }


        public async Task DeleteAsync(int id)
        {
            var league = await _leagueRepository.GetByIdAsync(id);
            if (league == null)
                throw new ValidationException("League not found");

            // Resim varsa sil
            if (!string.IsNullOrEmpty(league.ImagePath))
            {
                var imagePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", league.ImagePath.TrimStart('/'));

                if (File.Exists(imagePath))
                {
                    File.Delete(imagePath);
                }
            }

            await _leagueRepository.Remove(league);
            await _leagueRepository.SaveChangesAsync();
        }


    }
}
