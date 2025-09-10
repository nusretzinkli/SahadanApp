import { configureStore } from '@reduxjs/toolkit';
import appReducer from '../features/app/appSlice';
import uiReducer from '../features/ui/uiSlice';
import leagueReducer from '../features/league/leagueSlice';
import teamReducer from '../features/team/teamSlice';
import playerReducer from '../features/player/playerSlice';

export const store = configureStore({
  reducer: {
    app: appReducer,
    ui: uiReducer,
    league: leagueReducer,
    team: teamReducer,
    player: playerReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch; 