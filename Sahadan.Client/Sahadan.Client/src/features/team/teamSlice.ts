import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Team } from '../../types';
import { teamApi } from '../../services/api';

// --- Team State ---
interface TeamState {
  teams: Team[];
  loading: boolean;
  error: string | null;
}

const initialState: TeamState = {
  teams: [],
  loading: false,
  error: null,
};

// --- GET ALL TEAMS ---
export const fetchTeams = createAsyncThunk(
  'team/fetchTeams',
  async (_, { rejectWithValue }) => {
    try {
      const teams = await teamApi.getAll();
      return teams;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch teams');
    }
  }
);

// --- ADD TEAM ---
export const addTeam = createAsyncThunk(
  'team/addTeam',
  async (
    newTeam: { teamName: string; leagueId: number; image: File },
    thunkAPI
  ) => {
    try {
      const formData = new FormData();
      formData.append('TeamName', newTeam.teamName);
      formData.append('LeagueId', newTeam.leagueId.toString());
      formData.append('Image', newTeam.image);

      const response = await fetch('https://localhost:7099/api/team', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        return thunkAPI.rejectWithValue(
          errorText || 'Takım eklenirken hata oluştu'
        );
      }

      // Başarılı olursa listeyi güncelle
      await thunkAPI.dispatch(fetchTeams());
      return true;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error instanceof Error ? error.message : 'Takım eklenirken hata oluştu'
      );
    }
  }
);

// --- DELETE TEAM ---
export const deleteTeam = createAsyncThunk(
  'team/deleteTeam',
  async (id: number, { dispatch, rejectWithValue }) => {
    try {
      await teamApi.delete(id);
      await dispatch(fetchTeams());
      return id;
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : 'Failed to delete team'
      );
    }
  }
);

const teamSlice = createSlice({
  name: 'team',
  initialState,
  reducers: {
    clearTeams: (state) => {
      state.teams = [];
    },
    setTeams: (state, action: PayloadAction<Team[]>) => {
      state.teams = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // --- Fetch Teams ---
      .addCase(fetchTeams.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTeams.fulfilled, (state, action) => {
        state.loading = false;
        state.teams = action.payload;
      })
      .addCase(fetchTeams.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // --- Add Team ---
      .addCase(addTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addTeam.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
        // Liste fetchTeams ile güncellendi
      })
      .addCase(addTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      // --- Delete Team ---
      .addCase(deleteTeam.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteTeam.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
        // Liste fetchTeams ile güncellendi
      })
      .addCase(deleteTeam.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearTeams, setTeams } = teamSlice.actions;
export default teamSlice.reducer;
