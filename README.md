# Pomodoro Grove 3D

> **Status:** Experimental (playable MVP).

Pomodoro Grove 3D is a cozy pomodoro game where a 3D garden grows only when you focus. Each minute gives Focus you can spend to unlock plants, creatures, and zones.

## Screenshots

**Menu:**
![Menu screen](public/images/settings.png)

**Plant Collection:**
![Plant Collection](public/images/plant%20collection.png)

**Gameplay:**
![Gameplay](public/images/plant%20gameplay.png)

**Key Principles:**
- No punishments
- No decay
- No streak loss
- No failure states
- Progress is slow, meaningful, and permanent

## Features

### Study Timer
- Start and end study sessions with one click
- Earn Focus (1 per minute) while studying
- Track your dedication (total lifetime study time)

### The Grove
- Beautiful, persistent world that only grows when you study
- Gentle animations and particle effects during study sessions
- Multiple zones to unlock (Meadow, Forest, Riverbank, Hilltop, Spirit Grove)

### Growth System
- 30+ unique nodes to grow (plants, creatures, structures, environment)
- Multi-stage growth for trees and plants
- Each node has unique unlock requirements
- Spend Focus to grow your world

### Zones
- **Meadow** - Always available, your starting zone
- **Forest** - Unlocks at 5 hours dedication
- **Riverbank** - Unlocks at 15 hours dedication
- **Hilltop** - Unlocks at 30 hours dedication
- **Spirit Grove** - Unlocks at 60 hours dedication (legendary zone)

### Lore
- Discover poetic lore fragments as you study
- 10 unique lore pieces that tell the story of the Grove
- Unlock as you reach dedication milestones

### Stats Tracking
- Total Focus (spendable currency)
- Total Dedication (lifetime study time)
- Session count
- Longest session
- Nodes grown
- Zones unlocked

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **CSS3** - Styling with animations
- **LocalStorage** - Data persistence

## Getting Started

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Navigate to the project
cd "Pomodoro Grove 3D"

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Repository

GitHub: https://github.com/TawbeBaker/pomodoro-grove-3D

## License

MIT License. See [LICENSE](LICENSE).
