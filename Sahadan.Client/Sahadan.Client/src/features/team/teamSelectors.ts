import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';

// Basic selectors
export const selectAllTeams = (state: RootState) => state.team.teams;
export const selectTeamLoading = (state: RootState) => state.team.loading;
export const selectTeamError = (state: RootState) => state.team.error;

// Memoized selectors
export const selectTeamById = createSelector(
  [selectAllTeams, (state: RootState, teamId: number) => teamId],
  (teams, teamId) => teams.find(team => team.teamId === teamId)
);

// Team type doesn't have leagueId, removing this selector
// export const selectTeamsByLeague = createSelector(
//   [selectAllTeams, (state: RootState, leagueId: number) => leagueId],
//   (teams, leagueId) => teams.filter(team => team.leagueId === leagueId)
// );

export const selectTeamsCount = createSelector(
  [selectAllTeams],
  (teams) => teams.length
);

// Memoized selector for pagination
export const selectPaginatedTeams = createSelector(
  [selectAllTeams, (state: RootState, page: number) => page, (state: RootState, page: number, itemsPerPage: number) => itemsPerPage],
  (teams, page, itemsPerPage) => {
    const start = (page - 1) * itemsPerPage;
    return teams.slice(start, start + itemsPerPage);
  }
);
