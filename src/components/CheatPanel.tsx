import React, { useState } from 'react';
import { useGame } from '../contexts/useGame';
import './CheatPanel.css';

export const CheatPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { gameState, addFocus, addDedication, unlockAllZones, resetProgress } = useGame();

  if (!isOpen) {
    return (
      <button className="cheat-toggle" onClick={() => setIsOpen(true)} title="Developer Cheats (Ctrl+Shift+C)">
        🔧
      </button>
    );
  }

  return (
    <div className="cheat-panel">
      <div className="cheat-header">
        <h3>Developer Cheats</h3>
        <button className="cheat-close" onClick={() => setIsOpen(false)}>×</button>
      </div>

      <div className="cheat-section">
        <h4>Resources</h4>
        <button onClick={() => addFocus(100)}>+100 Focus</button>
        <button onClick={() => addFocus(1000)}>+1000 Focus</button>
        <button onClick={() => addDedication(300)}>+5 Hours</button>
        <button onClick={() => addDedication(3600)}>+60 Hours</button>
      </div>

      <div className="cheat-section">
        <h4>Unlocks</h4>
        <button onClick={unlockAllZones}>Unlock All Zones</button>
        <button onClick={() => addDedication(10000)}>Max Dedication</button>
      </div>

      <div className="cheat-section">
        <h4>Testing</h4>
        <button onClick={resetProgress} className="danger">Reset All Progress</button>
      </div>

      <div className="cheat-stats">
        <div>Focus: {gameState.playerStats.totalFocus}</div>
        <div>Dedication: {Math.floor(gameState.playerStats.totalDedication / 60)}m</div>
        <div>Nodes: {Object.keys(gameState.nodes).length}</div>
      </div>
    </div>
  );
};
