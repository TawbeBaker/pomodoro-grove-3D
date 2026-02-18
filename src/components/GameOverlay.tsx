import React, { useEffect, useState } from 'react';
import { useGame } from '../contexts/useGame';
import { usePlantStore } from '../hooks/usePlantStore';
import './GameOverlay.css';

type OverlayProps = {
  backgroundColor: string;
  onBackgroundColorChange: (color: string) => void;
};

export const GameOverlay: React.FC<OverlayProps> = ({ backgroundColor, onBackgroundColorChange }) => {
  const { gameState } = useGame();
  const { plants, focusPoints, gardenLevel } = usePlantStore();
  const [sessionTime, setSessionTime] = useState(0);
  const [showStats, setShowStats] = useState(false);

  // Update session timer
  useEffect(() => {
    if (gameState.currentSession?.active) {
      const interval = setInterval(() => {
        const elapsed = Math.floor((Date.now() - gameState.currentSession!.startTime) / 1000);
        setSessionTime(elapsed);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setSessionTime(0);
    }
  }, [gameState.currentSession?.active, gameState.currentSession?.startTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const totalDedicationMinutes = Math.floor(gameState.playerStats.totalDedication / 60);
  const totalDedicationHours = Math.floor(totalDedicationMinutes / 60);
  const remainingMinutes = totalDedicationMinutes % 60;

  return (
    <div className="game-overlay">
      <button className="stats-toggle" onClick={() => setShowStats(!showStats)} aria-label="Open stats and settings">
        ⚙️
      </button>

      {showStats && (
        <div className="stats-modal" role="dialog" aria-modal="true">
          <div className="stats-modal-content">
            <div className="stats-modal-header">
              <div>
                <p className="eyebrow">Focus Grove</p>
                <h2>Your run at a glance</h2>
              </div>
              <button className="close-btn" onClick={() => setShowStats(false)} aria-label="Close stats">
                ✕
              </button>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-icon">🌱</span>
                <div className="stat-body">
                  <p className="stat-label">Plants</p>
                  <p className="stat-value">{plants.length}</p>
                </div>
              </div>

              <div className="stat-card">
                <span className="stat-icon">✨</span>
                <div className="stat-body">
                  <p className="stat-label">Focus Points</p>
                  <p className="stat-value">{focusPoints}</p>
                </div>
              </div>

              <div className="stat-card">
                <span className="stat-icon">⏱️</span>
                <div className="stat-body">
                  <p className="stat-label">Total Time</p>
                  <p className="stat-value">{totalDedicationHours}h {remainingMinutes}m</p>
                </div>
              </div>

              <div className="stat-card">
                <span className="stat-icon">🎯</span>
                <div className="stat-body">
                  <p className="stat-label">Sessions</p>
                  <p className="stat-value">{gameState.playerStats.totalSessions}</p>
                </div>
              </div>

              <div className="stat-card highlight">
                <span className="stat-icon">🏆</span>
                <div className="stat-body">
                  <p className="stat-label">Garden Level</p>
                  <p className="stat-value">{gardenLevel}</p>
                </div>
              </div>

              {gameState.currentSession?.active && (
                <div className="stat-card wide">
                  <div className="session-chip">In session</div>
                  <div className="stat-body">
                    <p className="stat-label">Current focus run</p>
                    <p className="stat-value">{formatTime(sessionTime)}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="settings-block">
              <div>
                <p className="eyebrow">Settings</p>
                <h3>Make it yours</h3>
              </div>
              <label className="color-picker">
                <span>Background color</span>
                <input
                  type="color"
                  aria-label="Choose background color"
                  value={backgroundColor}
                  onChange={(e) => onBackgroundColorChange(e.target.value)}
                />
              </label>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
