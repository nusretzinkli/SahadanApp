import React from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { setActiveMenu, clearSelection, setShowMoreLeagues, setShowMoreTeams } from '../features/app/appSlice';
import { setRightPanelOpen } from '../features/ui/uiSlice';
import '../styles/sidebar.scss';

const Sidebar: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeMenu = useAppSelector(state => state.app.activeMenu);
  const sidebarOpen = useAppSelector(state => state.ui.sidebarOpen);

  const handleMenuClick = (menu: 'leagues' | 'teams') => {
    dispatch(setActiveMenu(menu));
    dispatch(setRightPanelOpen(true));
    dispatch(clearSelection());
    dispatch(setShowMoreLeagues(false));
    dispatch(setShowMoreTeams(false));
  };

  const handlePlayersClick = () => {
    dispatch(setActiveMenu('players'));
    dispatch(setRightPanelOpen(false));
    dispatch(clearSelection());
    dispatch(setShowMoreLeagues(false));
    dispatch(setShowMoreTeams(false));
  };

  return (
    <div className={`sidebar ${sidebarOpen ? 'open' : 'closed'}`}>
      <div className="sidebar-header">
        <h2>SahadanApp</h2>
      </div>
      
      <nav className="sidebar-nav">
        <button
          className={`nav-item ${activeMenu === 'leagues' ? 'active' : ''}`}
          onClick={() => handleMenuClick('leagues')}
        >
          Leagues
        </button>
        
        <button
          className={`nav-item ${activeMenu === 'teams' ? 'active' : ''}`}
          onClick={() => handleMenuClick('teams')}
        >
          Teams
        </button>
        
        <button
          className={`nav-item ${activeMenu === 'players' ? 'active' : ''}`}
          onClick={handlePlayersClick}
        >
          Players
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
