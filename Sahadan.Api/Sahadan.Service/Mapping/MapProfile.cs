using AutoMapper;
using Sahadan.Core.DTOs;
using Sahadan.Core.Models;

public class MapProfile : Profile
{
    public MapProfile()
    {
        // Player
        CreateMap<Player, PlayerDto>()
            .ForMember(dest => dest.TeamName, opt => opt.MapFrom(src => src.Team != null ? src.Team.TeamName : null))
            .ForMember(dest => dest.Image, opt => opt.MapFrom(src => new ImageDto { Url = src.ImagePath }));
        CreateMap<CreatePlayerDto, Player>();

        // Team
        CreateMap<Team, TeamDto>()
            .ForMember(dest => dest.Image, opt => opt.MapFrom(src => new ImageDto { Url = src.ImagePath }));
        CreateMap<CreateTeamDto, Team>();

        // League
        CreateMap<League, LeagueDto>()
            .ForMember(dest => dest.Image, opt => opt.MapFrom(src => new ImageDto { Url = src.ImagePath }));
        CreateMap<CreateLeagueDto, League>();


        // League with Teams Only
        CreateMap<League, LeagueWithTeamsOnlyDto>()
            .ForMember(dest => dest.Image, opt => opt.MapFrom(src => new ImageDto { Url = src.ImagePath }));
        CreateMap<Team, TeamDtoWithoutPlayers>()
            .ForMember(dest => dest.Image, opt => opt.MapFrom(src => new ImageDto { Url = src.ImagePath }));
    }
}
