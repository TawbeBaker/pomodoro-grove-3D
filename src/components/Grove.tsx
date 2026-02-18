import React, { useEffect, useRef, useState } from 'react';
import { useGame } from '../contexts/useGame';
import { nodeDefinitions } from '../data/nodes';
import { assetManager } from '../utils/assets';
import { weatherManager } from '../utils/weather';
import type { WeatherCondition, TimeOfDay } from '../utils/weather';
import type { NodeDefinition } from '../types';
import './Grove.css';

export const Grove: React.FC = () => {
  const { gameState } = useGame();
  const groveRef = useRef<HTMLDivElement>(null);
  const [weather, setWeather] = useState<WeatherCondition>(weatherManager.getCurrentWeather());
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>(weatherManager.getCurrentTimeOfDay());

  // Update weather and time of day
  useEffect(() => {
    const updateWeatherAndTime = () => {
      const { weather: newWeather, timeOfDay: newTimeOfDay } = weatherManager.updateWeather(
        gameState.playerStats.totalDedication / 60
      );
      setWeather(newWeather);
      setTimeOfDay(newTimeOfDay);
    };

    updateWeatherAndTime();
    const interval = setInterval(updateWeatherAndTime, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [gameState.playerStats.totalDedication]);

  // Gentle animation when studying
  useEffect(() => {
    if (gameState.currentSession?.active && groveRef.current) {
      groveRef.current.classList.add('studying');
    } else if (groveRef.current) {
      groveRef.current.classList.remove('studying');
    }
  }, [gameState.currentSession?.active]);

  const getNodeInstance = (nodeDefId: string) => gameState.nodes[nodeDefId];

  const renderNode = (nodeDef: NodeDefinition) => {
    const instance = getNodeInstance(nodeDef.id);
    if (!instance) return null;

    const currentStage = nodeDef.stages[instance.currentStage];
    if (!currentStage) return null;

    return (
      <div
        key={nodeDef.id}
        className={`grove-node ${nodeDef.type} ${currentStage.visualState}`}
        style={{
          left: `${nodeDef.position.x}%`,
          top: `${nodeDef.position.y}%`,
        }}
        title={`${nodeDef.name} - ${currentStage.name}`}
      >
        <div className="node-visual">
          {renderNodeVisual(nodeDef, currentStage.visualState)}
        </div>
      </div>
    );
  };

  const renderNodeVisual = (nodeDef: NodeDefinition, visualState: string) => {
    const asset = assetManager.getSprite(visualState);

    if (asset instanceof HTMLImageElement) {
      return (
        <img
          src={asset.src}
          alt={nodeDef.name}
          className={`node-visual ${nodeDef.type}-visual ${visualState.split('-').join(' ')}`}
        />
      );
    }

    // Fallback to emoji
    return (
      <div className={`node-visual ${nodeDef.type}-visual ${visualState.split('-').join(' ')}`}>
        {asset}
      </div>
    );
  };

  return (
    <div
      className={`grove-container ${weather.visualEffect} ${timeOfDay.id}`}
      ref={groveRef}
      style={{
        '--sky-gradient': timeOfDay.skyGradient,
        '--light-intensity': timeOfDay.lightIntensity,
      } as React.CSSProperties}
    >
      <div className="grove-sky"></div>
      <div className="grove-ground"></div>

      {weather.particleEffect && (
        <div className={`weather-particles ${weather.particleEffect}`}>
          {/* Weather particles will be styled in CSS */}
        </div>
      )}

      <div className="grove-nodes">
        {nodeDefinitions.map((nodeDef) => renderNode(nodeDef))}
      </div>

      {gameState.currentSession?.active && (
        <div className="grove-particles">
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
          <div className="particle"></div>
        </div>
      )}

      {Object.keys(gameState.nodes).length === 0 && (
        <div className="grove-empty">
          <p>Your grove awaits.</p>
          <p className="subtitle">Study to bring it to life.</p>
        </div>
      )}
    </div>
  );
};
