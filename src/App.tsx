import { GameProvider } from './contexts/GameContext';
import { NotificationProvider } from './contexts/NotificationContext';
import { Grove3D } from './components/Grove3D';
import { StudyTimer } from './components/StudyTimer';
import { NotificationContainer } from './components/NotificationContainer';
import { AssetImporter } from './components/AssetImporter';
import { CheatPanel } from './components/CheatPanel';
import './App.css';

function App() {
  return (
    <NotificationProvider>
      <GameProvider>
        <div className="app fullscreen">
          <main className="main-content fullscreen-grove">
            <Grove3D />
          </main>

          <aside className="sidebar left floating">
            <StudyTimer />
          </aside>

          <header className="app-header floating">
            <h1 className="app-title">Focus Grove</h1>
          </header>

          <CheatPanel />
          <NotificationContainer />
          <AssetImporter />
        </div>
      </GameProvider>
    </NotificationProvider>
  );
}

export default App;