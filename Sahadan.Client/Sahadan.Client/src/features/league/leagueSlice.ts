// Import Redux Toolkit and required dependencies
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { League } from '../../types';
import { leagueApi } from '../../services/api';
import { fetchTeams } from '../team/teamSlice';

// Define league state type
interface LeagueState {
  leagues: League[];      // League list
  loading: boolean;       // Loading state
  error: string | null;   // Error message
}

// Initial state values
const initialState: LeagueState = {
  leagues: [],
  loading: false,
  error: null,
};

// Async thunk to fetch all leagues from API
export const fetchLeagues = createAsyncThunk(
  'league/fetchLeagues',
  async (_, { rejectWithValue }) => {
    try {
      const leagues = await leagueApi.getAll();
      return leagues;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch leagues');
    }
  }
);

// Async thunk to delete league with specified ID
export const deleteLeague = createAsyncThunk(
  'league/deleteLeague',
  async (id: number, { dispatch, getState, rejectWithValue }) => {
    try {
      await leagueApi.delete(id);
      await dispatch(fetchLeagues()); // Update leagues

      const state: any = getState();
      const selectedLeague = state.app.selectedLeague;

      // If deleted league is selected, reset selection
      if (selectedLeague && selectedLeague.leagueId === id) {
        dispatch({ type: 'app/setSelectedLeague', payload: null });
      }

      return id;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete league');
    }
  }
);


// Async thunk to delete all leagues (currently has same function as fetchLeagues)
export const deleteLeagues = createAsyncThunk(
  'league/deleteLeagues',
  async (_, { rejectWithValue }) => {
    try {
      const leagues = await leagueApi.getAll();
      return leagues;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch leagues');
    }
  }
);

// Async thunk to add new league
export const addLeague = createAsyncThunk(
  'league/addLeague',
  async (newLeague: { leagueName: string; value: number; image: File }, thunkAPI) => {
    // Create FormData and add league information
    const formData = new FormData();
    formData.append('LeagueName', newLeague.leagueName);
    formData.append('Value', newLeague.value.toString());
    formData.append('Image', newLeague.image);

    // Send POST request to API
    const response = await fetch('https://localhost:7099/api/league', {
      method: 'POST',
      body: formData,
    });

    // Error check
    if (!response.ok) {
      const errorText = await response.text();
      return thunkAPI.rejectWithValue(errorText || 'Error occurred while adding league');
    }

    // If successful, update league list
    await thunkAPI.dispatch(fetchLeagues());
    return true;
  }
);

// Create league slice
const leagueSlice = createSlice({
  name: 'league',
  initialState,
  reducers: {
    // Clear league list
    clearLeagues: (state) => {
      state.leagues = [];
    },
    // Update league list
    setLeagues: (state, action: PayloadAction<League[]>) => {
      state.leagues = action.payload;
    },
  },
  // Extra reducers to manage async thunk states
  extraReducers: (builder) => {
    builder
      // When loading leagues
      .addCase(fetchLeagues.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      // When leagues loaded successfully
      .addCase(fetchLeagues.fulfilled, (state, action) => {
        state.loading = false;
        state.leagues = action.payload;
      })
      // When league loading failed
      .addCase(fetchLeagues.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // When league added successfully
      .addCase(addLeague.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        // List already updated with fetchLeagues
      })
      // When league addition failed
      .addCase(addLeague.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});


// Export actions and reducer
export const { clearLeagues, setLeagues } = leagueSlice.actions;
export default leagueSlice.reducer; 