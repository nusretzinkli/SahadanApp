import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { AppState, League, Team, Player } from '../../types';

const initialState: AppState = {
  selectedLeague: null,
  selectedTeam: null,
  selectedPlayer: null,
  activeMenu: null,
  showMoreLeagues: false,
  showMoreTeams: false,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setActiveMenu: (state, action: PayloadAction<'leagues' | 'teams' | 'players' | null>) => {
      state.activeMenu = action.payload;
    },
    setSelectedLeague: (state, action: PayloadAction<League | null>) => {
      state.selectedLeague = action.payload;
      if (action.payload) {
        state.selectedTeam = null;
        state.selectedPlayer = null;
      }
    },
    setSelectedTeam: (state, action: PayloadAction<Team | null>) => {
      state.selectedTeam = action.payload;
      if (action.payload) {
        state.selectedPlayer = null;
      }
    },
    setSelectedPlayer: (state, action: PayloadAction<Player | null>) => {
      state.selectedPlayer = action.payload;
    },
    setShowMoreLeagues: (state, action: PayloadAction<boolean>) => {
      state.showMoreLeagues = action.payload;
    },
    setShowMoreTeams: (state, action: PayloadAction<boolean>) => {
      state.showMoreTeams = action.payload;
    },
    clearSelection: (state) => {
      state.selectedLeague = null;
      state.selectedTeam = null;
      state.selectedPlayer = null;
    },
    goBack: (state) => {
      if (state.selectedPlayer) {
        state.selectedPlayer = null;
      } else if (state.selectedTeam) {
        state.selectedTeam = null;
      } else if (state.selectedLeague) {
        state.selectedLeague = null;
      }
    },
  },
});

export const {
  setActiveMenu,
  setSelectedLeague,
  setSelectedTeam,
  setSelectedPlayer,
  setShowMoreLeagues,
  setShowMoreTeams,
  clearSelection,
  goBack,
} = appSlice.actions;

export default appSlice.reducer;
