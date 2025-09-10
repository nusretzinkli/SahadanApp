import React, { useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import {
  setShowMoreLeagues,
  setShowMoreTeams,
  setSelectedLeague,
  setSelectedTeam,
  setActiveMenu,
  setSelectedPlayer,
} from '../features/app/appSlice';
import { setRightPanelOpen } from '../features/ui/uiSlice';
import { addLeague } from '../features/league/leagueSlice';
import { addTeam } from '../features/team/teamSlice';
import '../styles/right-panel.scss';

const RightPanel: React.FC = () => {
  const dispatch = useAppDispatch();
  const { activeMenu, selectedLeague } = useAppSelector((state) => state.app);
  const { leagues } = useAppSelector((state) => state.league);
  const { teams } = useAppSelector((state) => state.team);

  const [showModal, setShowModal] = useState(false);

  // --- Lig form state ---
  const [leagueName, setLeagueName] = useState('');
  const [value, setValue] = useState<string>('0');
  const [leagueImage, setLeagueImage] = useState<File | null>(null);

  // --- Takım form state ---
  const [teamName, setTeamName] = useState('');
  const [teamLeagueId, setTeamLeagueId] = useState<number>(0);
  const [teamImage, setTeamImage] = useState<File | null>(null);

  // --- LIG EKLEME ---
  const handleLeagueSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!leagueName || !leagueImage) {
      alert('League name and image are required!');
      return;
    }

    const numericValue = Number(value);
    if (isNaN(numericValue)) {
      alert('Please enter a valid number for Value.');
      return;
    }

    dispatch(addLeague({ leagueName, value: numericValue, image: leagueImage }))
      .unwrap()
      .then(() => {
        alert('League added successfully!');
        setShowModal(false);
        setLeagueName('');
        setValue('0');
        setLeagueImage(null);
      })
      .catch(() => alert('An error occurred while adding league.'));
  };

  // --- TAKIM EKLEME ---
  const handleTeamSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!teamName || !teamImage || !teamLeagueId) {
      alert('Team name, associated league and image are required!');
      return;
    }

    dispatch(addTeam({ teamName, leagueId: teamLeagueId, image: teamImage }))
      .unwrap()
      .then(() => {
        alert('Team added successfully!');
        setShowModal(false);
        setTeamName('');
        setTeamLeagueId(0);
        setTeamImage(null);
      })
      .catch(() => alert('An error occurred while adding team.'));
  };

  const handleShowMore = () => {
    if (activeMenu === 'leagues') {
      dispatch(setSelectedLeague(null));
      dispatch(setSelectedTeam(null));
      dispatch(setSelectedPlayer(null));
      dispatch(setShowMoreLeagues(true));
      dispatch(setRightPanelOpen(false));
    } else if (activeMenu === 'teams') {
      dispatch(setSelectedLeague(null));
      dispatch(setSelectedTeam(null));
      dispatch(setSelectedPlayer(null));
      dispatch(setShowMoreTeams(true));
      dispatch(setRightPanelOpen(false));
    }
  };

  const handleLeagueClick = (league: any) => {
    dispatch(setSelectedLeague(league));
    dispatch(setRightPanelOpen(false));
  };

  const handleTeamClick = (team: any) => {
    dispatch(setSelectedTeam(team));
    dispatch(setRightPanelOpen(false));
  };

  const handlePanelMouseLeave = () => {
    dispatch(setRightPanelOpen(false));
  };

  const renderContent = () => {
    if (activeMenu === 'leagues') {
      const displayLeagues = leagues.slice(0, 7);
      return (
        <div className="panel-content">
          <h3>Leagues ({leagues.length})</h3>
          <div className="item-list">
            {displayLeagues.map((league) => (
              <div
                key={league.leagueId}
                className="item"
                onClick={() => handleLeagueClick(league)}
              >
                <span className="item-image-frame">
                  <img
                    src={`https://localhost:7099/${league.image?.url}`}
                    alt={league.leagueName}
                    className="item-image"
                  />
                </span>
                <span>{league.leagueName}</span>
              </div>
            ))}
          </div>
          {leagues.length > 7 && (
            <button className="show-more-btn" onClick={handleShowMore}>
              Show more ({leagues.length - 7} more)
            </button>
          )}
        </div>
      );
    }

    if (activeMenu === 'teams') {
      const displayTeams = teams.slice(0, 7);
      return (
        <div className="panel-content">
          <h3>Teams ({teams.length})</h3>
          <div className="item-list">
            {displayTeams.map((team) => (
              <div
                key={team.teamId}
                className="item"
                onClick={() => handleTeamClick(team)}
              >
                <span className="item-image-frame">
                  <img
                    src={`https://localhost:7099/${team.image?.url}`}
                    alt={team.teamName}
                    className="item-image"
                  />
                </span>
                <span>{team.teamName}</span>
              </div>
            ))}
          </div>
          {teams.length > 7 && (
            <button className="show-more-btn" onClick={handleShowMore}>
              Show more ({teams.length - 7} more)
            </button>
          )}
        </div>
      );
    }

    return null;
  };

  // --- Modal içerikleri ---
  const renderModalContent = () => {
    if (activeMenu === 'leagues') {
      return (
        <form onSubmit={handleLeagueSubmit} className="modal-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="League Name"
              value={leagueName}
              onChange={(e) => setLeagueName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <input
              type="number"
              placeholder="Value"
              value={value}
              onChange={(e) => setValue(e.target.value)}
            />
          </div>
          <div className="form-group">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setLeagueImage(e.target.files?.[0] || null)}
            />
          </div>
          <div className="modal-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={() => setShowModal(false)}>
              Cancel
            </button>
          </div>
        </form>
      );
    }

    if (activeMenu === 'teams') {
      return (
        <form onSubmit={handleTeamSubmit} className="modal-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="Team Name"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
            />
          </div>
          <div className="form-group">
            <select
              value={teamLeagueId}
              onChange={(e) => setTeamLeagueId(Number(e.target.value))}
            >
              <option value={0}>Select Associated League</option>
              {leagues.map((l) => (
                <option key={l.leagueId} value={l.leagueId}>
                  {l.leagueName}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setTeamImage(e.target.files?.[0] || null)}
            />
          </div>
          <div className="modal-actions">
            <button type="submit">Save</button>
            <button type="button" onClick={() => setShowModal(false)}>
              Cancel
            </button>
          </div>
        </form>
      );
    }
    return null;
  };

  return (
    <div className="right-panel" onMouseLeave={handlePanelMouseLeave}>
      <div className="panel-header">
        {activeMenu === 'leagues' && (
          <button className="add-btn" onClick={() => setShowModal(true)}>
            + Add League
          </button>
        )}
        {activeMenu === 'teams' && (
          <button className="add-btn" onClick={() => setShowModal(true)}>
            + Add Team
          </button>
        )}
        <h3></h3>
        <button className="close-btn">×</button>
      </div>
      {renderContent()}

      {showModal && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>
              {activeMenu === 'leagues' ? 'Add New League' : 'Add New Team'}
            </h3>
            {renderModalContent()}
          </div>
        </div>
      )}
    </div>
  );
};

export default RightPanel;
