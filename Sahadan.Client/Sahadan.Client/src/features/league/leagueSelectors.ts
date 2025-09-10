import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../../app/store';

// Temel selectorlar
export const selectAllLeagues = (state: RootState) => state.league.leagues;
export const selectLeagueLoading = (state: RootState) => state.league.loading;
export const selectLeagueError = (state: RootState) => state.league.error;

// Memoized selectorlar
export const selectLeagueById = createSelector(
  [selectAllLeagues, (state: RootState, leagueId: number) => leagueId],
  (leagues, leagueId) => leagues.find(league => league.leagueId === leagueId)
);

export const selectLeaguesCount = createSelector(
  [selectAllLeagues],
  (leagues) => leagues.length
);

// Pagination için memoized selector
export const selectPaginatedLeagues = createSelector(
  [selectAllLeagues, (state: RootState, page: number) => page, (state: RootState, page: number, itemsPerPage: number) => itemsPerPage],
  (leagues, page, itemsPerPage) => {
    const start = (page - 1) * itemsPerPage;
    return leagues.slice(start, start + itemsPerPage);
  }
);
