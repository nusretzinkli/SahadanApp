using AutoMapper;
using Sahadan.Core.DTOs;
using Sahadan.Core.Exceptions;
using Sahadan.Core.Models;
using Sahadan.Core.Repositories;
using Sahadan.Core.Services;

namespace Sahadan.Service.Services
{
    public class PlayerService : IPlayerService
    {
        private readonly IPlayerRepository _playerRepository;
        private readonly ITeamRepository _teamRepository;
        private readonly IMapper _mapper;

        public PlayerService(IPlayerRepository playerRepository, ITeamRepository teamRepository, IMapper mapper)
        {
            _playerRepository = playerRepository;
            _teamRepository = teamRepository;
            _mapper = mapper;
        }

        public async Task<IEnumerable<PlayerDto>> GetAllPlayerAsync()
        {
            var players = await _playerRepository.GetAllsPlayerAsync();
            return _mapper.Map<IEnumerable<PlayerDto>>(players);
        }

        public async Task<PlayerDto> GetByIdAsync(int id)
        {
            var player = await _playerRepository.GetPlayerWithTeamAsync(id);
            return _mapper.Map<PlayerDto>(player);
        }

        public async Task<List<PlayerDto>> SearchByPlayerNameAsync(string name)
        {
            var players = await _playerRepository.SearchByPlayerNameRepoAsync(name);
            return _mapper.Map<List<PlayerDto>>(players);
        }

        public async Task CreateAsync(CreatePlayerDto dto)
        {
            if (dto.TeamId.HasValue)
            {
                var teamExists = await _teamRepository.ExistsAsync(dto.TeamId.Value);
                if (!teamExists)
                    throw new ValidationException("Team not found.");
            }

            var player = _mapper.Map<Player>(dto);
            await _playerRepository.AddAsync(player);
            await _playerRepository.SaveChangesAsync();
        }

        public async Task DeleteAsync(int id)
        {
            var player = await _playerRepository.GetByIdAsync(id);
            if (player == null)
                throw new ValidationException("Player not found");


            // Resim varsa sil
            if (!string.IsNullOrEmpty(player.ImagePath))
            {
                var imagePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", player.ImagePath.TrimStart('/'));

                if (File.Exists(imagePath))
                {
                    File.Delete(imagePath);
                }
            }

            await _playerRepository.Remove(player);
            await _playerRepository.SaveChangesAsync();
        }


        public async Task TransferAsync(PlayerTransferDto dto)
        {
            var player = await _playerRepository.GetByIdAsync(dto.PlayerId);
            if (player == null)
                throw new ValidationException("Player not found.");

            var teamExists = await _teamRepository.ExistsAsync(dto.TargetTeamId);
            if (!teamExists)
                throw new ValidationException("Target team not found.");

            player.TeamId = dto.TargetTeamId;
            _playerRepository.Update(player);
            await _playerRepository.SaveChangesAsync();
        }
    }
}
