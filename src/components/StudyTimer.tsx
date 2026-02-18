import React, { useEffect, useCallback } from 'react';
import { useGame } from '../contexts/useGame';
import { formatTime } from '../utils/gameState';
import './StudyTimer.css';

export const StudyTimer: React.FC = () => {
  const { gameState, startSession, endSession } = useGame();
  const session = gameState.currentSession;

  const handleToggle = useCallback(() => {
    if (session?.active) {
      endSession();
    } else {
      startSession();
    }
  }, [session?.active, startSession, endSession]);

  // Keyboard shortcut: Space to start/stop
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        handleToggle();
      }
    };

    document.addEventListener('keydown', handleKeyPress);
    return () => document.removeEventListener('keydown', handleKeyPress);
  }, [handleToggle]);

  return (
    <div className="study-timer floating">
      <div className="timer-display">
        {session?.active ? (
          <>
            <div className="timer-time">{formatTime(session.duration)}</div>
            <div className="timer-focus">+{session.focusEarned} Focus</div>
          </>
        ) : (
          <div className="timer-idle">Ready to study</div>
        )}
      </div>

      <button
        className={`timer-button ${session?.active ? 'active' : ''}`}
        onClick={handleToggle}
        title="Keyboard shortcut: Space"
      >
        {session?.active ? 'End Session' : 'Ready to study'}
      </button>

      {!session?.active && (
        <div className="keyboard-hint">Tap or press Space to start</div>
      )}

      {session && !session.active && session.focusEarned > 0 && (
        <div className="session-complete">
          <p>Session complete!</p>
          <p>Earned {session.focusEarned} Focus in {formatTime(session.duration)}</p>
        </div>
      )}
    </div>
  );
};
