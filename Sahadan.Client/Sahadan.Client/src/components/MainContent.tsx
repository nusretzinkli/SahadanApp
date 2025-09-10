import React, { useEffect, useState, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchLeagues, deleteLeague } from '../features/league/leagueSlice';
import { fetchTeams, deleteTeam } from '../features/team/teamSlice';
import { fetchPlayers, deletePlayer, addPlayer, removePlayerOptimistic, addPlayerOptimistic } from '../features/player/playerSlice';
import { selectPaginatedPlayers, selectAllPlayers } from '../features/player/playerSelectors';
import { setSelectedLeague, setSelectedTeam, setSelectedPlayer } from '../features/app/appSlice';
import PlayerCard from './PlayerCard';
import '../styles/main-content.scss';

// Dynamic items per page based on browser size
const getItemsPerPage = () => {
  if (typeof window === 'undefined') return 24; // Default for server-side rendering
  const width = window.innerWidth;
  if (width <= 480) return 6; // Mobile: 1 column
  if (width <= 768) return 12; // Tablet: 2 columns
  if (width <= 1200) return 20; // Desktop: 3-4 columns
  return 24; // Large screen: 4-5 columns
};

const MainContent: React.FC = () => {
  const dispatch = useAppDispatch();

  const {
    activeMenu,
    selectedLeague,
    selectedTeam,
    selectedPlayer,
    showMoreLeagues,
    showMoreTeams,
  } = useAppSelector((state) => state.app);
  const { loading: leagueLoading, leagues } = useAppSelector((state) => state.league);
  const { loading: teamLoading, teams } = useAppSelector((state) => state.team);
  const { loading: playerLoading } = useAppSelector((state) => state.player);

  const [showAddModal, setShowAddModal] = useState(false);
  const [showAddTeamModal, setShowAddTeamModal] = useState(false);
  
  // Player form states
  const [playerName, setPlayerName] = useState('');
  const [playerTeamId, setPlayerTeamId] = useState<number | "">('');
  const [playerPosition, setPlayerPosition] = useState<string>('');
  const [playerSalary, setPlayerSalary] = useState<number | ''>('');
  const [playerImage, setPlayerImage] = useState<File | null>(null);
  
  // Team form states
  const [teamName, setTeamName] = useState('');
  const [teamLeagueId, setTeamLeagueId] = useState<number | "">('');
  const [teamImage, setTeamImage] = useState<File | null>(null);

  const [activePlayerId, setActivePlayerId] = useState<number | null>(null);

  // Pagination states - must be defined before selectors
  const [leaguePage, setLeaguePage] = useState(1);
  const [teamPage, setTeamPage] = useState(1);
  const [playerPage, setPlayerPage] = useState(1);
  
  // Dynamic items per page
  const [itemsPerPage, setItemsPerPage] = useState(24); // Default value
  
  // Debug console log
  console.log('MainContent render - itemsPerPage:', itemsPerPage, 'playerPage:', playerPage);
  
  // Use optimized selectors - after states
  const allPlayers = useAppSelector(selectAllPlayers);
  const paginatedPlayers = useAppSelector((state) => {
    const result = selectPaginatedPlayers(state, playerPage, itemsPerPage);
    console.log('Selector result - allPlayers:', allPlayers.length, 'paginatedPlayers:', result.length);
    return result;
  });

  // Optimized callbacks
  const handlePlayerClick = useCallback((player: any) => {
    setActivePlayerId(player.id);
    dispatch(setSelectedPlayer(player));
    dispatch(setSelectedTeam(null));
    dispatch(setSelectedLeague(null));
  }, [dispatch]);

  const handlePlayerDelete = useCallback((playerId: number) => {
    setPlayerPage(1);
    // Optimistic update - remove from UI immediately
    dispatch(removePlayerOptimistic(playerId));
    // Then delete from API
    dispatch(deletePlayer(playerId));
  }, [dispatch]);

  useEffect(() => {
    if (activeMenu === 'leagues') {
      dispatch(fetchLeagues());
    } else if (activeMenu === 'teams') {
      dispatch(fetchTeams());
    } else if (activeMenu === 'players') {
      dispatch(fetchPlayers());
    }
  }, [activeMenu, dispatch]);

  // Window resize event listener ve initial setup
  useEffect(() => {
    // Set itemsPerPage on initial load
    setItemsPerPage(getItemsPerPage());
    
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    setLeaguePage(1);
    setTeamPage(1);
    setPlayerPage(1);
  }, [activeMenu]);

  // Transition from league detail to team detail
  const handleTeamClick = (team: any) => {
    dispatch(setSelectedTeam(team));
    dispatch(setSelectedLeague(null));  // Exit league detail
    dispatch(setSelectedPlayer(null));  // Reset player detail if exists
  };

  // Transition from team detail to player detail - this function is now defined with useCallback

  // Helper function that returns items per page (only for leagues and teams)
  const paginate = (data: any[], page: number) => {
    const start = (page - 1) * itemsPerPage;
    return data.slice(start, start + itemsPerPage);
  };

  const resetPlayerForm = () => {
    setPlayerName('');
    setPlayerTeamId('');
    setPlayerPosition('');
    setPlayerSalary('');
    setPlayerImage(null);
  };

  const resetTeamForm = () => {
    setTeamName('');
    setTeamLeagueId('');
    setTeamImage(null);
  };

  const handleAddPlayerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !playerName ||
      playerTeamId === '' ||
      !playerPosition ||
      playerSalary === '' ||
      !playerImage
    ) {
      alert('All fields are required!');
      return;
    }

    // Clear form and close modal
    resetPlayerForm();
    setShowAddModal(false);

    // Send to API - without optimistic update
    dispatch(
      addPlayer({
        name: playerName,
        teamId: playerTeamId as number,
        position: playerPosition,
        salary: Number(playerSalary),
        image: playerImage,
      })
    )
      .unwrap()
      .then(() => {
        alert('Player added successfully!');
        // Refresh player list
        dispatch(fetchPlayers());
      })
      .catch((error) => {
        console.error('Player addition error:', error);
        alert(`Error occurred while adding player: ${error}`);
      });
  };

  const handleAddTeamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName || teamLeagueId === '' || !teamImage) {
      alert('All fields are required!');
      return;
    }

    // Clear form and close modal
    resetTeamForm();
    setShowAddTeamModal(false);

    // Send to API (team addition API should be added)
    alert('Team addition feature is not yet implemented!');
  };

  const renderPagination = (total: number, currentPage: number, setPage: (p: number) => void) => {
    const totalPages = Math.ceil(total / itemsPerPage);
    if (totalPages <= 1) return null;

    return (
      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? 'active' : ''}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    );
  };

  const renderContent = () => {
    // --- PLAYER DETAIL ---
    if (selectedPlayer) {
      return (
        <div className="detail-view">
          <h2>Player Detail</h2>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 12,
              marginBottom: 16,
            }}
          >
            <div className="detail-image-frame">
              <img
                src={`https://localhost:7099/${selectedPlayer.image?.url}`}
                alt={selectedPlayer.name}
                className="detail-image"
              />
            </div>
            <button
              className="delete-player-btn"
              title="Delete Player"
              onClick={() => {
                if (
                  window.confirm(`Are you sure you want to delete player ${selectedPlayer.name}?`)
                ) {
                  setPlayerPage(1);
                  dispatch(deletePlayer(selectedPlayer.id));
                  dispatch(setSelectedPlayer(null));
                }
              }}
              style={{ height: 32, padding: '0 12px', cursor: 'pointer' }}
            >
              🗑
            </button>
          </div>
          <p>Player: {selectedPlayer.name}</p>
          <p>Team: {selectedPlayer.teamName}</p>
          <p>Position: {selectedPlayer.position}</p>
        </div>
      );
    }

    // --- LEAGUE DETAIL ---
    if (selectedLeague) {
      return (
        <div className="detail-view">
          <h2>League Detail</h2>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 12,
              marginBottom: 16,
            }}
          >
            <div className="detail-image-frame">
              <img
                src={`https://localhost:7099/${selectedLeague.image?.url}`}
                alt={selectedLeague.leagueName}
                className="detail-image"
              />
            </div>
            <button
              className="delete-league-btn"
              title="Delete League"
              onClick={() => {
                if (
                  window.confirm(
                    `Are you sure you want to delete league ${selectedLeague.leagueName}?`
                  )
                ) {
                  setLeaguePage(1);
                  dispatch(deleteLeague(selectedLeague.leagueId));
                  dispatch(setSelectedLeague(null));
                }
              }}
              style={{ height: 32, padding: '0 12px', cursor: 'pointer' }}
            >
              🗑
            </button>
          </div>
          <p>League: {selectedLeague.leagueName}</p>
          <p>Team Count: {selectedLeague.teams.length}</p>
          <div className="teams-list">
            <h3>Teams:</h3>
            {selectedLeague.teams.map((team: any) => (
              <div
                key={team.teamId}
                className="team-item"
                onClick={() => handleTeamClick(team)}
                style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
              >
                <span className="item-image-frame">
                  <img
                    src={`https://localhost:7099/${team.image?.url}`}
                    alt={team.teamName}
                    className="item-image"
                  />
                </span>
                <span>{team.teamName}</span>
                <span style={{ marginLeft: 'auto', marginRight: 8 }}>
                  Player Count: {team.players.length}
                </span>
                <button
                  className="delete-team-btn"
                  title="Delete Team"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (
                      window.confirm(`Are you sure you want to delete team ${team.teamName}?`)
                    ) {
                      dispatch(deleteTeam(team.teamId));
                    }
                  }}
                  style={{ marginLeft: 4 }}
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // --- TEAM DETAIL ---
    if (selectedTeam) {
      return (
        <div className="detail-view">
          <h2>Team Detail</h2>
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              gap: 12,
              marginBottom: 16,
            }}
          >
            <div className="detail-image-frame">
              <img
                src={`https://localhost:7099/${selectedTeam.image?.url}`}
                alt={selectedTeam.teamName}
                className="detail-image"
              />
            </div>
            <button
              className="delete-team-btn"
              title="Delete Team"
              onClick={() => {
                if (
                  window.confirm(`Are you sure you want to delete team ${selectedTeam.teamName}?`)
                ) {
                  setTeamPage(1);
                  dispatch(deleteTeam(selectedTeam.teamId));
                  dispatch(setSelectedTeam(null));
                }
              }}
            >
              🗑
            </button>
          </div>
          <p>Team: {selectedTeam.teamName}</p>
          <p>Player Count: {selectedTeam.players.length}</p>
          <div className="players-list">
            <h3>Players:</h3>
            {selectedTeam.players.map((player: any) => (
              <div
                key={player.id}
                className="player-item"
                onClick={() => handlePlayerClick(player)}
                style={{ cursor: 'pointer' }}
              >
                <span className="item-image-frame">
                  <img
                    src={`https://localhost:7099/${player.image?.url}`}
                    alt={player.name}
                    className="item-image"
                  />
                </span>
                <span className="player-name">{player.name}</span>
                <div style={{ flex: 1 }} />
                <span className="player-positions">{player.position}</span>
                <button
                  className="delete-player-btn"
                  title="Delete Player"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (window.confirm(`Are you sure you want to delete player ${player.name}?`)) {
                      dispatch(deletePlayer(player.id));
                    }
                  }}
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // --- LEAGUE LIST ---
    if (activeMenu === 'leagues' && showMoreLeagues) {
      const paginatedLeagues = paginate(leagues, leaguePage);

      return (
        <div className="list-view">
          <h2>Leagues</h2>
          <div className="leagues-grid">
            {paginatedLeagues.map((league) => (
              <div
                key={league.leagueId}
                className="league-card"
                style={{ position: 'relative', cursor: 'pointer' }}
                onClick={() => dispatch(setSelectedLeague(league))}
              >
                <button
                  className="delete-league-btn"
                  title="Delete League"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (
                      window.confirm(`Are you sure you want to delete league ${league.leagueName}?`)
                    ) {
                      setLeaguePage(1);
                      dispatch(deleteLeague(league.leagueId));
                    }
                  }}
                  style={{ position: 'absolute', top: 6, right: 6 }}
                >
                  🗑
                </button>
                <span className="item-image-frame">
                  <img
                    src={`https://localhost:7099/${league.image?.url}`}
                    alt={league.leagueName}
                    className="item-image"
                  />
                </span>
                <h3>{league.leagueName}</h3>
                <p>Team Count: {league.teams.length}</p>
              </div>
            ))}
          </div>
          {renderPagination(leagues.length, leaguePage, setLeaguePage)}
        </div>
      );
    }

    // --- TEAM LIST ---
    if (activeMenu === 'teams' && showMoreTeams) {
      const paginatedTeams = paginate(teams, teamPage);

      return (
        <div className="list-view">
          <h2>
            Teams{' '}
            <button className="add-btn" onClick={() => setShowAddTeamModal(true)}>
              + Add Team
            </button>
          </h2>
          
          {showAddTeamModal && (
            <div className="modal-backdrop">
              <div className="modal">
                <h3>Add New Team</h3>
                <form onSubmit={handleAddTeamSubmit} className="modal-form">
                  <div className="form-group">
                    <label htmlFor="teamName">Team Name:</label>
                    <input
                      id="teamName"
                      type="text"
                      placeholder="Enter team name"
                      value={teamName}
                      onChange={(e) => setTeamName(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="teamLeague">League:</label>
                    <select
                      id="teamLeague"
                      value={teamLeagueId}
                      onChange={(e) =>
                        setTeamLeagueId(e.target.value === '' ? '' : Number(e.target.value))
                      }
                      required
                    >
                      <option value="" disabled>
                        Select league
                      </option>
                      {leagues.map((league) => (
                        <option key={league.leagueId} value={league.leagueId}>
                          {league.leagueName}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="teamImage">Team Logo:</label>
                    <input
                      id="teamImage"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setTeamImage(e.target.files?.[0] || null)}
                      required
                    />
                  </div>
                  
                  <div className="modal-actions">
                    <button type="submit" className="btn-primary">Add Team</button>
                    <button type="button" className="btn-secondary" onClick={() => { resetTeamForm(); setShowAddTeamModal(false); }}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
          <div className="teams-grid">
            {paginatedTeams.map((team) => (
              <div
                key={team.teamId}
                className="team-card"
                style={{ position: 'relative', cursor: 'pointer' }}
                onClick={() => dispatch(setSelectedTeam(team))}
              >
                <button
                  className="delete-team-btn"
                  title="Delete Team"
                  onClick={(e) => {
                    e.stopPropagation();
                    if (
                      window.confirm(`Are you sure you want to delete team ${team.teamName}?`)
                    ) {
                      setTeamPage(1);
                      dispatch(deleteTeam(team.teamId));
                    }
                  }}
                  style={{ position: 'absolute', top: 6, right: 6 }}
                >
                  🗑
                </button>
                <span className="item-image-frame">
                  <img
                    src={`https://localhost:7099/${team.image?.url}`}
                    alt={team.teamName}
                    className="item-image"
                  />
                </span>
                <h3>{team.teamName}</h3>
                <p>Player Count: {team.players.length}</p>
              </div>
            ))}
          </div>
          {renderPagination(teams.length, teamPage, setTeamPage)}
        </div>
      );
    }

    // --- PLAYER LIST ---
    if (activeMenu === 'players') {
      return (
        <div className="list-view">
          <h2>
            Players{' '}
            <button className="add-btn" onClick={() => setShowAddModal(true)}>
              + Add Player
            </button>
          </h2>
          {showAddModal && (
            <div className="modal-backdrop">
              <div className="modal">
                <h3>Add New Player</h3>
                <form onSubmit={handleAddPlayerSubmit} className="modal-form">
                  <div className="form-group">
                    <label htmlFor="playerName">Player Name:</label>
                    <input
                      id="playerName"
                      type="text"
                      placeholder="Enter player name"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="playerTeam">Team:</label>
                    <select
                      id="playerTeam"
                      value={playerTeamId}
                      onChange={(e) =>
                        setPlayerTeamId(e.target.value === '' ? '' : Number(e.target.value))
                      }
                      required
                    >
                      <option value="" disabled>
                        Select team
                      </option>
                      {teams.map((team) => (
                        <option key={team.teamId} value={team.teamId}>
                          {team.teamName}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="playerPosition">Position:</label>
                    <select
                      id="playerPosition"
                      value={playerPosition}
                      onChange={(e) => setPlayerPosition(e.target.value)}
                      required
                    >
                      <option value="" disabled>
                        Select position
                      </option>
                      <option value="Forward">Forward</option>
                      <option value="Midfielder">Midfielder</option>
                      <option value="Defender">Defender</option>
                      <option value="Goalkeeper">Goalkeeper</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="playerSalary">Salary (TL):</label>
                    <input
                      id="playerSalary"
                      type="number"
                      placeholder="Enter salary amount"
                      value={playerSalary}
                      onChange={(e) => setPlayerSalary(Number(e.target.value))}
                      required
                      min={0}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="playerImage">Player Photo:</label>
                    <input
                      id="playerImage"
                      type="file"
                      accept="image/*"
                      onChange={(e) => setPlayerImage(e.target.files?.[0] || null)}
                      required
                    />
                  </div>
                  
                  <div className="modal-actions">
                    <button type="submit" className="btn-primary">Add Player</button>
                    <button type="button" className="btn-secondary" onClick={() => { resetPlayerForm(); setShowAddModal(false); }}>
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          <div className="players-grid">
            {paginatedPlayers.map((player) => (
              <PlayerCard
                key={player.id}
                player={player}
                isActive={activePlayerId === player.id}
                onPlayerClick={handlePlayerClick}
                onDeleteClick={handlePlayerDelete}
              />
            ))}
          </div>
          {renderPagination(allPlayers.length, playerPage, setPlayerPage)}
        </div>
      );
    }

    return <div>Please select a category from the left menu.</div>;
  };

return (
  <main
    className="main-content"
    style={{
      backgroundImage: "url('/yenistad.jpg')",
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      minHeight: "100vh",
    }}
  >
    {leagueLoading || teamLoading || playerLoading ? (
      <div className="loading-indicator">Loading...</div>
    ) : (
      renderContent()
    )}
  </main>
);

};

export default MainContent;
