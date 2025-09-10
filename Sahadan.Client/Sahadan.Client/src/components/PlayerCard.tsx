import React, { memo, useCallback } from 'react';
import { useAppDispatch } from '../app/hooks';
import { setSelectedPlayer, setSelectedLeague, setSelectedTeam } from '../features/app/appSlice';
import { Player } from '../types';

interface PlayerCardProps {
  player: Player;
  isActive: boolean;
  onPlayerClick: (player: Player) => void;
  onDeleteClick: (playerId: number) => void;
}

const PlayerCard: React.FC<PlayerCardProps> = memo(({ 
  player, 
  isActive, 
  onPlayerClick, 
  onDeleteClick 
}) => {
  const dispatch = useAppDispatch();

  const handleClick = useCallback(() => {
    onPlayerClick(player);
    dispatch(setSelectedPlayer(player));
    dispatch(setSelectedLeague(null));
    dispatch(setSelectedTeam(null));
  }, [player, onPlayerClick, dispatch]);

  const handleDeleteClick = useCallback((e: React.MouseEvent) => {
    e.stopPropagation();
    if (window.confirm(`Are you sure you want to delete player ${player.name}?`)) {
      onDeleteClick(player.id);
    }
  }, [player.id, player.name, onDeleteClick]);

  return (
    <div
      className={`player-card${isActive ? ' active' : ''}`}
      onClick={handleClick}
      style={{ position: 'relative', cursor: 'pointer' }}
    >
      <button
        className="delete-player-btn"
        title="Delete Player"
        onClick={handleDeleteClick}
        style={{ position: 'absolute', top: 6, right: 6 }}
      >
        🗑
      </button>
      <span className="item-image-frame">
        <img
          src={(() => {
            const imageUrl = player.image?.url;
            console.log('PlayerCard - Image URL:', imageUrl, 'Player ID:', player.id);
            
            // Temporary URLs (blob: or data:)
            if (imageUrl?.startsWith('blob:') || imageUrl?.startsWith('data:')) {
              return imageUrl;
            }
            
            // URLs from API
            if (imageUrl) {
              return `https://localhost:7099/${imageUrl}`;
            }
            
            // Default image
            return '/placeholder-player.jpg';
          })()}
          alt={player.name}
          className="item-image"
          onError={(e) => {
            console.error('Failed to load image:', e.currentTarget.src);
            e.currentTarget.src = '/placeholder-player.jpg';
          }}
        />
      </span>
      <h3>{player.name}</h3>
      <p>Position: {player.position || 'Not specified'}</p>
    </div>
  );
});

PlayerCard.displayName = 'PlayerCard';

export default PlayerCard;
