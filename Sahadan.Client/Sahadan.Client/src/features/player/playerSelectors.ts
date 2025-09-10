import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';

// Basic selectors
export const selectAllPlayers = (state: RootState) => state.player.players;
export const selectPlayerLoading = (state: RootState) => state.player.loading;
export const selectPlayerError = (state: RootState) => state.player.error;

// Memoized selectors - only recalculated when changes occur
export const selectPlayersByTeam = createSelector(
  [selectAllPlayers, (state: RootState, teamName: string) => teamName],
  (players, teamName) => players.filter(player => player.teamName === teamName)
);

export const selectPlayerById = createSelector(
  [selectAllPlayers, (state: RootState, playerId: number) => playerId],
  (players, playerId) => players.find(player => player.id === playerId)
);

export const selectPlayersCount = createSelector(
  [selectAllPlayers],
  (players) => players.length
);

// Memoized selector for pagination
export const selectPaginatedPlayers = createSelector(
  [selectAllPlayers, (state: RootState, page: number) => page, (state: RootState, page: number, itemsPerPage: number) => itemsPerPage],
  (players, page, itemsPerPage) => {
    const start = (page - 1) * itemsPerPage;
    return players.slice(start, start + itemsPerPage);
  }
);
