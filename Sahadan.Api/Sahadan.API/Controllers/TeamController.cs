using Microsoft.AspNetCore.Mvc;
using Sahadan.Core.DTOs;
using Sahadan.Core.DTOs.Requests;
using Sahadan.Core.Services;
using Sahadan.Service.Services;
using System.Linq;

namespace Sahadan.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class TeamController : ControllerBase
    {
        private readonly ITeamService _teamService;

        public TeamController(ITeamService teamService)
        {
            _teamService = teamService;
        }

        [HttpGet("get-all")]
        public async Task<IActionResult> GetAll()
        {
            var teams = await _teamService.GetAllTeamAsync();
            return Ok(CustomResponse<List<TeamDto>>.SuccessResponse(teams.ToList()));
        }

        [HttpGet("get-all-without-players")]
        public async Task<IActionResult> GetAllOnlyTeam()
        {
            var teams = await _teamService.GetAllOnlyTeamsAsync();
            return Ok(CustomResponse<List<TeamDtoWithoutPlayers>>.SuccessResponse(teams.ToList()));
        }

        [HttpGet("with-id/get-all")]
        public async Task<IActionResult> GetById([FromQuery] int id)
        {
            if (id <= 0)
                return BadRequest(CustomResponse<string>.Fail("Invalid team ID."));

            var team = await _teamService.GetByIdAsync(id);

            if (team == null)
                return NotFound(CustomResponse<string>.Fail("Team not found."));

            return Ok(CustomResponse<TeamDto>.SuccessResponse(team));
        }

        [HttpGet("with-id/get-all-without-players")]
        public async Task<IActionResult> GetByIdWithoutPlayers([FromQuery] int id)
        {
            if (id <= 0)
                return BadRequest(CustomResponse<string>.Fail("Invalid team ID."));

            var team = await _teamService.GetByIdWithoutPlayersAsync(id);

            if (team == null)
                return NotFound(CustomResponse<string>.Fail("Team not found."));

            return Ok(CustomResponse<TeamDtoWithoutPlayers>.SuccessResponse(team));
        }

        //[HttpPost]
        //public async Task<IActionResult> Create([FromBody] CreateTeamDto dto)
        //{
        //    if (!ModelState.IsValid)
        //    {
        //        var errors = ModelState.Values
        //            .SelectMany(v => v.Errors)
        //            .Select(e => e.ErrorMessage)
        //            .ToList();

        //        return BadRequest(CustomResponse<List<string>>.FailWithData(errors));
        //    }

        //    await _teamService.CreateAsync(dto);
        //    return Ok(CustomResponse<string>.SuccessResponse("Team created successfully."));
        //}
        [HttpPost]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> Create([FromForm] CreateTeamRequest request)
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
                var fileName = $"{request.TeamName.ToLower().Replace(" ", "_")}_{Guid.NewGuid().ToString().Substring(0, 8)}{extension}";
                var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
                Directory.CreateDirectory(folderPath);
                var filePath = Path.Combine(folderPath, fileName);

                using var stream = new FileStream(filePath, FileMode.Create);
                await request.Image.CopyToAsync(stream);

                imagePath = "/images/" + fileName;
            }

            var dto = new CreateTeamDto
            {
                TeamName = request.TeamName,
                LeagueId = request.LeagueId,
                ImagePath = imagePath
            };

            await _teamService.CreateAsync(dto);

            return Ok(CustomResponse<string>.SuccessResponse("Team created successfully"));
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            if (id <= 0)
                return BadRequest(CustomResponse<string>.Fail("Invalid team ID."));

            await _teamService.DeleteAsync(id);
            return Ok(CustomResponse<string>.SuccessResponse("Team deleted successfully."));
        }
    }
}
