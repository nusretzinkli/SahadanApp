using Microsoft.AspNetCore.Mvc;
using Sahadan.Core.DTOs;
using Sahadan.Core.DTOs.Requests;
using Sahadan.Core.Services;
using Sahadan.Service.Services;
using System;
using System.Linq;

namespace Sahadan.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class LeagueController : ControllerBase
    {
        private readonly ILeagueService _leagueService;

        public LeagueController(ILeagueService leagueService)
        {
            _leagueService = leagueService;
        }

        [HttpGet("get-all")]
        public async Task<IActionResult> GetAllLeague()
        {
            var result = await _leagueService.GetAllLeagueAsync();
            return Ok(CustomResponse<List<LeagueDto>>.SuccessResponse(result.ToList()));
        }

        [HttpGet("get-all-without-players")]
        public async Task<IActionResult> GetAllLeagueWithoutPlayers()
        {
            var result = await _leagueService.GetAllLeagueWithoutPlayersAsync();
            return Ok(CustomResponse<List<LeagueWithTeamsOnlyDto>>.SuccessResponse(result.ToList()));
        }

        [HttpGet("with-id/get-all")]
        public async Task<IActionResult> GetAllLeagueById([FromQuery] int id)
        {
            if (id <= 0)
                return BadRequest(CustomResponse<string>.Fail("Invalid league ID."));

            var result = await _leagueService.GetAllLeagueByIdAsync(id);

            if (result == null)
                return NotFound(CustomResponse<string>.Fail("League not found."));

            return Ok(CustomResponse<LeagueDto>.SuccessResponse(result));

        }

        [HttpGet("with-id/get-all-without-players")]
        public async Task<IActionResult> GetAllByIdLeagueWithoutPlayers([FromQuery] int id)
        {
            if (id <= 0)
                return BadRequest(CustomResponse<string>.Fail("Invalid league ID."));

            var result = await _leagueService.GetAllByIdLeagueWithoutPlayersAsync(id);

            if (result == null)
                return NotFound(CustomResponse<string>.Fail("League not found."));

            return Ok(CustomResponse<LeagueWithTeamsOnlyDto>.SuccessResponse(result));

        }

        //[HttpGet("search")]
        //public async Task<IActionResult> GetByLeagueName([FromQuery] string name)
        //{
        //    if (string.IsNullOrWhiteSpace(name))
        //        return BadRequest(CustomResponse<string>.Fail("Name cannot be empty."));

        //    var leagues = await _leagueService.SearchByLeagueNameAsync(name);

        //    if (leagues == null || !leagues.Any())
        //        return NotFound(CustomResponse<string>.Fail("No players found."));

        //    return Ok(CustomResponse<List<LeagueDto>>.SuccessResponse(leagues));
        //}

        [HttpPost]
        [Consumes("multipart/form-data")]
        public async Task<IActionResult> Create([FromForm] CreateLeagueRequest request)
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
                var fileName = $"{request.LeagueName.ToLower().Replace(" ", "_")}_{Guid.NewGuid().ToString().Substring(0, 8)}{extension}";
                var folderPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", "images");
                Directory.CreateDirectory(folderPath);
                var filePath = Path.Combine(folderPath, fileName);

                using var stream = new FileStream(filePath, FileMode.Create);
                await request.Image.CopyToAsync(stream);

                imagePath = "/images/" + fileName;
            }

            var dto = new CreateLeagueDto
            {
                LeagueName = request.LeagueName,
                Value = request.Value,
                ImagePath = imagePath
            };

            await _leagueService.CreateAsync(dto);

            return Ok(CustomResponse<string>.SuccessResponse("League created successfully"));
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            if (id <= 0)
                return BadRequest(CustomResponse<string>.Fail("Invalid league ID."));

            await _leagueService.DeleteAsync(id);
            return Ok(CustomResponse<string>.SuccessResponse("League deleted successfully."));
        }
    }
}
