using Sahadan.Core.DTOs;
using Sahadan.Core.Models;

namespace Sahadan.Core.Services
{
    public interface IPlayerService
    {
        Task<IEnumerable<PlayerDto>> GetAllPlayerAsync();
        Task<PlayerDto> GetByIdAsync(int id);

        Task<List<PlayerDto>> SearchByPlayerNameAsync(string name);
        Task CreateAsync(CreatePlayerDto dto);
        Task DeleteAsync(int id);
        Task TransferAsync(PlayerTransferDto dto);
    }
}
