using Microsoft.AspNetCore.Mvc;
using Sahadan.Core.DTOs;
using Sahadan.Core.DTOs.Requests;
using Sahadan.Core.Services;
using System;
using System.Linq;

namespace Sahadan.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PlayerController : ControllerBase
    {
        private readonly IPlayerService _playerService;

        public PlayerController(IPlayerService playerService)
        {
            _playerService = playerService;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var players = await _playerService.GetAllPlayerAsync();
            return Ok(CustomResponse<List<PlayerDto>>.SuccessResponse(players.ToList()));
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            if (id <= 0)
                return BadRequest(CustomResponse<string>.Fail("Invalid player ID."));

            var player = await _playerService.GetByIdAsync(id);

            if (player == null)
                return NotFound(CustomResponse<string>.Fail("Player not found."));

            return Ok(CustomResponse<PlayerDto>.SuccessResponse(player));
        }

        [HttpPost]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> Create([FromForm] CreatePlayerRequest request)
        {
            if (!ModelState.IsValid)
            {
                var errors = ModelState.Values
                    .SelectMany(v => v.Errors)
                    .Select(e => e.ErrorMessage)
                    .ToList();

                return BadRequest(CustomResponse<List<string>>.FailWithData(errors, "Validation failed"));
            }

            string? imagePath = null;

            if (request.Image != null && request.Image.Length > 0)
            {
                // Dosya uzantı kontrolü
                var allowedExtensions = new[] { ".jpg", ".jpeg", ".png" };
                var extension = Path.GetExtension(request.Image.FileName).ToLowerInvariant();

                if (!allowedExtensions.Contains(extension))
                    return BadRequest(CustomResponse<string>.Fail("Only .jpg, .jpeg, and .png files are allowed."));

                // Dosya boyutu kontrolü (2MB max)
                const long maxSize = 2 * 1024 * 1024;
                if (request.Image.Length > maxSize)
                    return BadRequest(CustomResponse<string>.Fail("Maximum file size is 2 MB."));

                // Dosya adı oyuncu adına göre
                var fileName = $"{request.Name.ToLower().Replace(" ", "_")}_{Guid.NewGuid().ToString().Substring(0, 8)}{extension}";
                var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
                Directory.CreateDirectory(folderPath);
                var filePath = Path.Combine(folderPath, fileName);

                using var stream = new FileStream(filePath, FileMode.Create);
                await request.Image.CopyToAsync(stream);

                imagePath = "/images/" + fileName;
            }

            var dto = new CreatePlayerDto
            {
                Name = request.Name,
                Positions = request.Positions,
                Salary = request.Salary,
                TeamId = request.TeamId,
                ImagePath = imagePath
            };

            await _playerService.CreateAsync(dto);

            return Ok(CustomResponse<string>.SuccessResponse("Player created successfully"));
        }



        [HttpPut("transfer")]
        public async Task<IActionResult> Transfer([FromBody] PlayerTransferDto dto)
        {
            if (dto.PlayerId <= 0 || dto.TargetTeamId <= 0)
                return BadRequest(CustomResponse<string>.Fail("Invalid player or team ID."));

            await _playerService.TransferAsync(dto);
            return Ok(CustomResponse<string>.SuccessResponse("Player transferred successfully."));
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            if (id <= 0)
                return BadRequest(CustomResponse<string>.Fail("Invalid player ID."));

            await _playerService.DeleteAsync(id);
            return Ok(CustomResponse<string>.SuccessResponse("Player deleted successfully."));
        }
    }
}
