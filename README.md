# 🕹️ .io Game Template by nerdblud

A minimal, real-time `.io` game template using Node.js and WebSockets, designed for developers to quickly build multiplayer games. 🚀

---

## Features
- ⚡ Real-time multiplayer with WebSockets
- 🧩 Entity-Component-System (ECS) architecture
- 🟢 Player movement & physics
- ⭐ Collectibles & collision detection
- 🖌️ Basic client with HTML5 Canvas rendering
- 📊 Simple HUD and leaderboard UI
- 🔧 Modular and ready for extension
- 🏗️ Multiple rooms support
- 💡 Easy to extend for new gameplay mechanics

---

## Installation

```bash
git clone https://github.com/nerdblud/io-game-template.git
cd io-game-template
npm install
npm run dev
````

1. Start the **server**:

```bash
npm run dev
```

2. Open the **client** in your browser:
   `client/index.html` 🖥️

3. Multiple browsers/tabs can connect to test multiplayer behavior.

---

## Usage

### Controls

* **W / ↑** → Move up
* **S / ↓** → Move down
* **A / ←** → Move left
* **D / →** → Move right

### Game Flow

1. Player connects to the server → server creates or joins a room
2. Player entity is spawned in the room
3. Server spawns collectibles for players to collect
4. PhysicsSystem updates player positions every tick
5. CollisionSystem checks for collectible pickup → updates score
6. Server broadcasts **STATE_UPDATE** to all players
7. Client renders players and collectibles in real-time

---

## Example `STATE_UPDATE` Packet

```json
{
  "type": "STATE_UPDATE",
  "entities": [
    { "id": "player1", "x": 100, "y": 150, "type": "player" },
    { "id": "entity123", "x": 300, "y": 250, "type": "collectible" }
  ]
}
```

---

## Folder Structure

```
io-game-template/
├── server/          # Game server & systems
│   ├── index.js
│   ├── GameServer.js
│   ├── RoomManager.js
│   ├── Entity.js
│   ├── systems/
│   │   ├── PhysicsSystem.js
│   │   ├── CollisionSystem.js
│   │   ├── ScoreSystem.js
│   │   └── SpawnSystem.js
│   └── utils/
│       ├── Logger.js
│       └── Config.js
├── client/          # Front-end client & UI
│   ├── index.html
│   ├── GameClient.js
│   ├── Renderer.js
│   ├── InputManager.js
│   └── ui/
│       ├── HUD.js
│       └── Leaderboard.js
├── shared/          # Shared constants, packets, components
│   ├── Constants.js
│   ├── Packets.js
│   └── Components.js
├── package.json
├── README.md
├── LICENSE
└── CONTRIBUTING.md
```

---

## Extending the Template

### Adding a New System

1. Create a new system file in `server/systems/`, e.g., `PowerUpSystem.js`
2. Implement an `update(entities, players)` method
3. Import and call it in `GameServer.js` inside the `update()` loop

### Adding a New Component

1. Add a class in `shared/Components.js` extending `Component`
2. Attach it to entities in `SpawnSystem` or when player joins
3. Update relevant systems to handle the new component

### Adding Client UI

1. Create a new module in `client/ui/`
2. Render it in `GameClient.js` each frame
3. Update via server packets as needed

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) 📝

* Report issues with clear steps
* Submit pull requests for bug fixes or new features
* Keep code modular, documented, and readable

---

## License

[MIT License](LICENSE.md)

