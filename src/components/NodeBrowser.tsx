import React, { useState } from 'react';
import { useGame } from '../contexts/useGame';
import { nodeDefinitions } from '../data/nodes';
import type { NodeDefinition } from '../types';
import { meetsRequirements } from '../utils/gameState';
import './NodeBrowser.css';

export const NodeBrowser: React.FC = () => {
  const { gameState, attemptGrowNode, canGrowNode } = useGame();
  const [selectedNode, setSelectedNode] = useState<NodeDefinition | null>(null);

  const getAvailableNodes = (): NodeDefinition[] => {
    return nodeDefinitions.filter((nodeDef) => {
      const instance = gameState.nodes[nodeDef.id];
      const zone = gameState.zones[nodeDef.zone];

      // Must be in unlocked zone
      if (!zone.unlocked) return false;

      // Either not grown yet, or has more stages to grow
      if (!instance) {
        return meetsRequirements(gameState, nodeDef.requirements);
      } else {
        return instance.currentStage < nodeDef.stages.length - 1;
      }
    });
  };

  const handleGrowNode = (nodeDef: NodeDefinition) => {
    const instance = gameState.nodes[nodeDef.id];
    const nextStageIndex = instance ? instance.currentStage + 1 : 0;
    const nextStage = nodeDef.stages[nextStageIndex];

    if (nextStage) {
      const success = attemptGrowNode(nodeDef.id, nextStageIndex, nextStage.focusCost);
      if (success) {
        setSelectedNode(null);
      }
    }
  };

  const getNextStage = (nodeDef: NodeDefinition) => {
    const instance = gameState.nodes[nodeDef.id];
    const nextStageIndex = instance ? instance.currentStage + 1 : 0;
    return nodeDef.stages[nextStageIndex];
  };

  const getCurrentStage = (nodeDef: NodeDefinition) => {
    const instance = gameState.nodes[nodeDef.id];
    if (!instance) return null;
    return nodeDef.stages[instance.currentStage];
  };

  const availableNodes = getAvailableNodes();

  return (
    <div className="node-browser">
      <h3>Available Growth</h3>

      {availableNodes.length === 0 ? (
        <div className="no-nodes">
          <p>No nodes available to grow right now.</p>
          <p className="hint">Study more to unlock new zones and nodes!</p>
        </div>
      ) : (
        <div className="node-list">
          {availableNodes.map((nodeDef) => {
            const nextStage = getNextStage(nodeDef);
            const currentStage = getCurrentStage(nodeDef);
            const canAfford = canGrowNode(
              nodeDef.id,
              nextStage?.focusCost || 0,
              nodeDef.requirements
            );

            return (
              <div
                key={nodeDef.id}
                className={`node-card ${!canAfford ? 'locked' : ''} ${
                  selectedNode?.id === nodeDef.id ? 'selected' : ''
                }`}
                onClick={() => setSelectedNode(nodeDef)}
              >
                <div className="node-header">
                  <span className="node-name">{nodeDef.name}</span>
                  <span className={`node-type ${nodeDef.type}`}>{nodeDef.type}</span>
                </div>

                <div className="node-description">{nodeDef.description}</div>

                {currentStage && (
                  <div className="current-stage">
                    Current: {currentStage.name}
                  </div>
                )}

                {nextStage && (
                  <div className="next-stage">
                    <div className="stage-name">
                      {currentStage ? '→' : ''} {nextStage.name}
                    </div>
                    <div className={`stage-cost ${!canAfford ? 'insufficient' : ''}`}>
                      {nextStage.focusCost} Focus
                    </div>
                  </div>
                )}

                {nodeDef.rarity && (
                  <div className={`rarity-badge ${nodeDef.rarity}`}>
                    {nodeDef.rarity}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {selectedNode && (
        <div className="node-details-modal" onClick={() => setSelectedNode(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-button" onClick={() => setSelectedNode(null)}>
              ✕
            </button>

            <h2>{selectedNode.name}</h2>
            <p className="modal-description">{selectedNode.description}</p>

            <div className="stage-progress">
              {selectedNode.stages.map((stage, index) => {
                const instance = gameState.nodes[selectedNode.id];
                const isComplete = instance && instance.currentStage >= index;
                const isCurrent = instance && instance.currentStage === index;
                const isNext = instance
                  ? instance.currentStage + 1 === index
                  : index === 0;

                return (
                  <div
                    key={stage.id}
                    className={`stage-item ${isComplete ? 'complete' : ''} ${
                      isCurrent ? 'current' : ''
                    } ${isNext ? 'next' : ''}`}
                  >
                    <div className="stage-indicator">
                      {isComplete ? '✓' : index + 1}
                    </div>
                    <div className="stage-info">
                      <div className="stage-title">{stage.name}</div>
                      <div className="stage-desc">{stage.description}</div>
                      {!isComplete && <div className="stage-focus">{stage.focusCost} Focus</div>}
                    </div>
                  </div>
                );
              })}
            </div>

            {(() => {
              const nextStage = getNextStage(selectedNode);
              const canAfford = nextStage && canGrowNode(
                selectedNode.id,
                nextStage.focusCost,
                selectedNode.requirements
              );

              return nextStage ? (
                <button
                  className={`grow-button ${!canAfford ? 'disabled' : ''}`}
                  onClick={() => canAfford && handleGrowNode(selectedNode)}
                  disabled={!canAfford}
                >
                  {canAfford
                    ? `Grow to ${nextStage.name} (${nextStage.focusCost} Focus)`
                    : 'Not enough Focus'}
                </button>
              ) : (
                <div className="fully-grown">✓ Fully Grown</div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};
