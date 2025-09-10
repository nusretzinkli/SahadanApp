import React from 'react';
import { useAppSelector } from '../app/hooks';
import Sidebar from '../components/Sidebar';
import RightPanel from '../components/RightPanel';
import MainContent from '../components/MainContent';
import '../styles/layout.scss';

const MainLayout: React.FC = () => {
  const { sidebarOpen, rightPanelOpen } = useAppSelector((state) => state.ui);

  return (
    <div className={`main-layout`}>
      <Sidebar />
      <div className={`content-area ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <MainContent />
        {rightPanelOpen && <RightPanel />}
      </div>
    </div>
  );
};

export default MainLayout; 