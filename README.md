# .io Game Template by nerdblud

A minimal real-time .io-style game template built with Node.js and WebSockets. This project is designed to help developers quickly prototype and build multiplayer browser games with a scalable and modular architecture.

---

## Features

* Real-time multiplayer using WebSockets
* Entity-Component-System (ECS) architecture
* Player movement and basic physics
* Collectibles and collision detection
* HTML5 Canvas client renderer
* Simple HUD and leaderboard interface
* Modular server and client structure
* Support for multiple game rooms
* Designed for easy extension and customization

---

## Installation

```bash
git clone https://github.com/nerdblud/IoGameTemplate.git
cd IoGameTemplate
npm install
npm run dev
```

1. Start the server:

```bash
npm run dev
```

2. Open the client in your browser:

```
client/index.html
```

3. Open multiple browser tabs or windows to test multiplayer behavior.

---

## Usage

### Controls

* W / Up Arrow — Move up
* S / Down Arrow — Move down
* A / Left Arrow — Move left
* D / Right Arrow — Move right

### Game Flow

1. Player connects to the server and is assigned to a room
2. A player entity is created and spawned
3. Server spawns collectibles
4. Physics system updates player positions each tick
5. Collision system detects collectible pickups and updates scores
6. Server broadcasts state updates to all connected clients
7. Client renders players and collectibles in real time

---

## Example STATE_UPDATE Packet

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
├── server/          # Game server and systems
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
├── client/          # Front-end client and UI
│   ├── index.html
│   ├── GameClient.js
│   ├── Renderer.js
│   ├── InputManager.js
│   └── ui/
│       ├── HUD.js
│       └── Leaderboard.js
├── shared/          # Shared constants, packets, and components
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

1. Create a new system file in `server/systems/` (for example, `PowerUpSystem.js`)
2. Implement an `update(entities, players)` method
3. Import and register the system in `GameServer.js` inside the main update loop

### Adding a New Component

1. Add a new class in `shared/Components.js` extending the base Component
2. Attach the component to entities in `SpawnSystem` or on player join
3. Update relevant systems to process the new component

### Adding Client UI

1. Create a new module in `client/ui/`
2. Render the UI component in `GameClient.js`
3. Update it using server packets as needed

---

## Contributing

See `CONTRIBUTING.md` for contribution guidelines.

* Report issues with clear reproduction steps
* Submit pull requests for bug fixes or new features
* Keep code modular, documented, and readable

---

## License

This project is licensed under the MIT License.
See the LICENSE file for details.

---
