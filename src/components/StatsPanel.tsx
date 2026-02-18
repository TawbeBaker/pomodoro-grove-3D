import React from 'react';
import { useGame } from '../contexts/useGame';
import { formatDedication } from '../utils/gameState';
import './StatsPanel.css';

export const StatsPanel: React.FC = () => {
  const { gameState } = useGame();
  const stats = gameState.playerStats;

  return (
    <div className="stats-panel">
      <h3>Your Grove</h3>

      <div className="stat-item primary">
        <span className="stat-label">Focus</span>
        <span className="stat-value">{stats.totalFocus}</span>
      </div>

      <div className="stat-item">
        <span className="stat-label">Dedication</span>
        <span className="stat-value">{formatDedication(stats.totalDedication)}</span>
      </div>

      <div className="stat-divider"></div>

      <div className="stat-item small">
        <span className="stat-label">Sessions</span>
        <span className="stat-value">{stats.totalSessions}</span>
      </div>

      <div className="stat-item small">
        <span className="stat-label">Longest</span>
        <span className="stat-value">{formatDedication(stats.longestSession)}</span>
      </div>

      <div className="stat-item small">
        <span className="stat-label">Nodes</span>
        <span className="stat-value">{Object.keys(gameState.nodes).length}</span>
      </div>

      <div className="stat-divider"></div>

      <div className="zones-unlocked">
        <span className="stat-label">Zones</span>
        <div className="zone-list">
          {Object.values(gameState.zones).map((zone) => (
            <div
              key={zone.id}
              className={`zone-badge ${zone.unlocked ? 'unlocked' : 'locked'}`}
              title={zone.unlocked ? zone.name : `Requires ${zone.dedicationRequired}m dedication`}
            >
              {zone.unlocked ? '✓' : '🔒'} {zone.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
