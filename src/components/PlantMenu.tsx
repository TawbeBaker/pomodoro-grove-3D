import React, { useState } from 'react';
import { usePlantStore } from '../hooks/usePlantStore';
import { PLANT_CATALOG } from '../types/plant';
import type { PlantType } from '../types/plant';
import './PlantMenu.css';

const previews: Record<string, string> = {
  monstera: '🪴',
  pothos: '🌿',
  sansevieria: '🌵',
  zzplant: '🍃',
  yucca: '🌵',
  cactus_a: '🌵',
  cactus_b: '🌵',
  cactus_c: '🌵',
  cactus_d: '🌵',
  succulent_b: '🪴',
  succulent_a: '🪴',
  succulent_c: '🪴',
  succulent_d: '🪴',
  pothos_vine: '🍃',
  alocasia: '🌿',
  watering_can: '🪣',
  garden_shovel: '🧰',
};

export const PlantMenu: React.FC<{ onPlantSelected: (typeId: string) => void }> = ({ onPlantSelected }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const { focusPoints, isPlantUnlocked, canAffordPlant, unlockedPlantTypes } = usePlantStore();

  const categories = ['all', 'houseplant', 'succulent', 'cactus', 'vine', 'decorative'];

  const filteredPlants = PLANT_CATALOG.filter(plant => {
    const categoryMatch = selectedCategory === 'all' || plant.category === selectedCategory;
    const isUnlocked = isPlantUnlocked(plant.id);
    return categoryMatch && isUnlocked;
  });

  const handlePlantClick = (plant: PlantType) => {
    if (canAffordPlant(plant.id)) {
      onPlantSelected(plant.id);
      setIsOpen(false);
    }
  };

  return (
    <div className="plant-menu-container">
      {/* Toggle button */}
      <button
        className={`plant-menu-toggle ${isOpen ? 'active' : ''}`}
        onClick={() => setIsOpen(!isOpen)}
        title="Plant Menu"
      >
        <span className="icon">🌱</span>
        <span className="focus-points">{focusPoints} FP</span>
      </button>

      {/* Menu panel */}
      {isOpen && (
        <div className="plant-menu-panel">
          <div className="plant-menu-header">
            <h2>🌿 Plant Collection</h2>
            <div className="focus-display">
              <span className="focus-icon">✨</span>
              <span className="focus-amount">{focusPoints}</span>
              <span className="focus-label">Focus Points</span>
            </div>
          </div>

          {/* Category filters */}
          <div className="category-filters">
            {categories.map(cat => (
              <button
                key={cat}
                className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat === 'all' ? '🌍 All' : 
                 cat === 'houseplant' ? '🏠 House' :
                 cat === 'succulent' ? '💎 Succulent' :
                 cat === 'cactus' ? '🌵 Cactus' :
                 cat === 'vine' ? '🌿 Vine' :
                 '🎁 Decor'}
              </button>
            ))}
          </div>

          {/* Plant grid */}
          <div className="plant-grid">
            {filteredPlants.map(plant => {
              const canAfford = canAffordPlant(plant.id);
              const rarityColor = 
                plant.rarity === 'common' ? '#90EE90' :
                plant.rarity === 'uncommon' ? '#87CEEB' :
                plant.rarity === 'rare' ? '#DDA0DD' :
                '#FFD700';

              return (
                <div
                  key={plant.id}
                  className={`plant-card ${!canAfford ? 'disabled' : ''}`}
                  onClick={() => handlePlantClick(plant)}
                  style={{ borderColor: rarityColor }}
                >
                  <div className="plant-preview" aria-hidden>
                    {previews[plant.id] ?? '🌱'}
                  </div>
                  <div className="plant-card-header">
                    <h3>{plant.name}</h3>
                    <span className="rarity-badge" style={{ backgroundColor: rarityColor }}>
                      {plant.rarity}
                    </span>
                  </div>
                  <p className="plant-description">{plant.description}</p>
                  <div className="plant-card-footer">
                    <span className="cost">
                      <span className="cost-icon">✨</span>
                      {plant.cost}
                    </span>
                    {!canAfford && <span className="insufficient">Not enough FP</span>}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Locked plants hint */}
          <div className="locked-plants-hint">
            <p>🔒 {PLANT_CATALOG.length - unlockedPlantTypes.length} plants locked</p>
            <small>Complete Pomodoro sessions to unlock more plants!</small>
          </div>
        </div>
      )}
    </div>
  );
};
