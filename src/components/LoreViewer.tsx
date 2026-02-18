import React, { useState } from 'react';
import { useGame } from '../contexts/useGame';
import { loreFragments } from '../data/lore';
import './LoreViewer.css';

export const LoreViewer: React.FC = () => {
  const { gameState } = useGame();
  const [selectedLoreId, setSelectedLoreId] = useState<string | null>(null);

  const unlockedLore = loreFragments.filter((lore) =>
    gameState.loreUnlocked.includes(lore.id)
  );

  const lockedLore = loreFragments.filter(
    (lore) => !gameState.loreUnlocked.includes(lore.id)
  );

  const selectedLore = selectedLoreId
    ? loreFragments.find((l) => l.id === selectedLoreId)
    : null;

  return (
    <div className="lore-viewer">
      <h3>Lore Fragments</h3>

      {unlockedLore.length === 0 ? (
        <div className="no-lore">
          <p>No lore discovered yet.</p>
          <p className="hint">Continue studying to uncover the grove's secrets...</p>
        </div>
      ) : (
        <>
          <div className="lore-list">
            {unlockedLore.map((lore) => (
              <div
                key={lore.id}
                className={`lore-card unlocked ${
                  selectedLoreId === lore.id ? 'selected' : ''
                }`}
                onClick={() => setSelectedLoreId(lore.id)}
              >
                <div className="lore-title">{lore.title}</div>
                <div className="lore-preview">
                  {lore.content.substring(0, 60)}...
                </div>
              </div>
            ))}
          </div>

          {lockedLore.length > 0 && (
            <div className="locked-lore-section">
              <h4>Undiscovered</h4>
              <div className="locked-lore-list">
                {lockedLore.slice(0, 3).map((lore) => (
                  <div key={lore.id} className="lore-card locked">
                    <div className="lore-title">???</div>
                    <div className="lore-requirement">
                      {lore.dedicationRequired}m dedication required
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {selectedLore && gameState.loreUnlocked.includes(selectedLore.id) && (
        <div className="lore-modal" onClick={() => setSelectedLoreId(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={() => setSelectedLoreId(null)}>
              ✕
            </button>

            <h2>{selectedLore.title}</h2>

            <div className="lore-content">{selectedLore.content}</div>

            {selectedLore.zone && (
              <div className="lore-zone">
                From: {selectedLore.zone.replace('-', ' ')}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
