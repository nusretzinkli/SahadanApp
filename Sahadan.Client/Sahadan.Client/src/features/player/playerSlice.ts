import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import { Player, RawPlayer } from '../../types';
import { playerApi } from '../../services/api';
import { fetchTeams } from '../team/teamSlice';

interface PlayerState {
  players: Player[];
  loading: boolean;
  error: string | null;
}

const initialState: PlayerState = {
  players: [],
  loading: false,
  error: null,
};

export const fetchPlayers = createAsyncThunk(
  'player/fetchPlayers',
  async (_, { rejectWithValue }) => {
    try {
      const rawPlayers = await playerApi.getAll();
      console.log('Raw players from API:', rawPlayers);
      // Convert positions array to single position string
      const processedPlayers: Player[] = rawPlayers.map(player => {
        console.log('Player positions:', player.positions, 'Type:', typeof player.positions);
        return {
          ...player,
          position: player.positions[0] || 'Not specified'
        };
      });
      return processedPlayers;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to fetch players');
    }
  }
);

export const deletePlayer = createAsyncThunk(
  'player/deletePlayer',
  async (id: number, { dispatch, rejectWithValue, getState }) => {
    try {
      await playerApi.delete(id);

      // Only update teams, don't fetch all players again
      await dispatch(fetchTeams());

      const state = getState() as any;
      const selectedTeam = state.app.selectedTeam;
      const teams = state.team.teams;

      if (selectedTeam) {
        const updatedTeam = teams.find((t: any) => t.teamId === selectedTeam.teamId) || null;
        dispatch({ type: 'app/setSelectedTeam', payload: updatedTeam });
      }

      return id;
    } catch (error) {
      return rejectWithValue(error instanceof Error ? error.message : 'Failed to delete player');
    }
  }
);

export const addPlayer = createAsyncThunk(
  'player/addPlayer',
  async (
    newPlayer: { name: string; position: string; salary: number; teamId: number; image: File; tempId?: number },
    thunkAPI
  ) => {
    try {
      const formData = new FormData();
      
      // Use field names expected by API
      formData.append('name', newPlayer.name);
      
      // Send position as single string
      formData.append('position', newPlayer.position);
      
      formData.append('salary', newPlayer.salary.toString());
      formData.append('teamId', newPlayer.teamId.toString());
      formData.append('image', newPlayer.image);

      console.log('Sent data:', {
        name: newPlayer.name,
        position: newPlayer.position,
        salary: newPlayer.salary,
        teamId: newPlayer.teamId,
        imageName: newPlayer.image.name
      });

      const response = await fetch('https://localhost:7099/api/Player', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('API Error:', response.status, errorText);
        return thunkAPI.rejectWithValue(`API Error (${response.status}): ${errorText}`);
      }

      const newPlayerData = await response.json();
      console.log('Successful response:', newPlayerData);
      console.log('Player data:', newPlayerData.data);
      console.log('Position:', newPlayerData.data?.position);
      console.log('Image URL:', newPlayerData.data?.image);
      
      // Log data from API
      console.log('Processed player data:', newPlayerData.data);
      console.log('Processed image URL:', newPlayerData.data?.image);
      
      // Also update teams
      await thunkAPI.dispatch(fetchTeams());

      return newPlayerData;
    } catch (error) {
      console.error('Player addition error:', error);
      return thunkAPI.rejectWithValue(error instanceof Error ? error.message : 'Unknown error');
    }
  }
);

const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    clearPlayers: (state) => {
      state.players = [];
    },
    setPlayers: (state, action: PayloadAction<Player[]>) => {
      state.players = action.payload;
    },
    addPlayerOptimistic: (state, action: PayloadAction<Player>) => {
      state.players.push(action.payload);
    },
    removePlayerOptimistic: (state, action: PayloadAction<number>) => {
      state.players = state.players.filter(player => player.id !== action.payload);
    },
    updatePlayerOptimistic: (state, action: PayloadAction<Player>) => {
      const index = state.players.findIndex(player => player.id === action.payload.id);
      if (index !== -1) {
        state.players[index] = action.payload;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlayers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlayers.fulfilled, (state, action) => {
        state.loading = false;
        state.players = action.payload;
      })
      .addCase(fetchPlayers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      })
      .addCase(addPlayer.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addPlayer.fulfilled, (state) => {
        state.loading = false;
        state.error = null;
      })
      .addCase(addPlayer.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { 
  clearPlayers, 
  setPlayers, 
  addPlayerOptimistic, 
  removePlayerOptimistic, 
  updatePlayerOptimistic 
} = playerSlice.actions;
export default playerSlice.reducer;
