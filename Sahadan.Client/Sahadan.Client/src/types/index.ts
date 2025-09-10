export interface ApiResponse<T> {
  success: boolean;
  message: string;
  statusCode: number;
  data: T;
}

export interface Image {
  url: string;
}

export interface Player {
  id: number;
  name: string;
  position: string;
  teamName: string;
  image: Image;
}

// Backend'den gelen raw data için
export interface RawPlayer {
  id: number;
  name: string;
  positions: string[];
  teamName: string;
  image: Image;
}

export interface Team {
  teamId: number;
  teamName: string;
  players: Player[];
  image: Image;
}

export interface League {
  leagueId: number;
  leagueName: string;
  teams: Team[];
  image: Image;
}

export interface AppState {
  selectedLeague: League | null;
  selectedTeam: Team | null;
  selectedPlayer: Player | null;
  activeMenu: 'leagues' | 'teams' | 'players' | null;
  showMoreLeagues: boolean;
  showMoreTeams: boolean;
}

export interface UIState {
  isLoading: boolean;
  error: string | null;
  sidebarOpen: boolean;
  rightPanelOpen: boolean;
} 