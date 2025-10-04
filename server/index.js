const WebSocket = require('ws');
const { v4: uuidv4 } = require('uuid');
const RoomManager = require('./RoomManager');
const SpawnSystem = require('./systems/SpawnSystem');
const { Packets } = require('../shared/Packets');
const { Velocity } = require('../shared/Components');

const PORT = 3000;
const roomManager = new RoomManager();
const wss = new WebSocket.Server({ port: PORT }, () => {
    console.log(`WebSocket server running on ws://localhost:${PORT}`);
});

wss.on('connection', (ws) => {
    const playerId = uuidv4();
    let currentRoom = null;
    let playerEntity = null;

    ws.on('message', (message) => {
        let packet;
        try { packet = JSON.parse(message); } catch { return; }

        switch (packet.type) {
            case 'JOIN_ROOM':
                currentRoom = packet.roomId || roomManager.createRoom();
                roomManager.addPlayer(currentRoom, { id: playerId, ws });

                // Spawn player entity
                playerEntity = SpawnSystem.spawnEntity(roomManager.rooms[currentRoom].game, playerId);
                playerEntity.addComponent('Velocity', new Velocity());

                for (let i = 0; i < 5; i++) {
                    SpawnSystem.spawnEntity(roomManager.rooms[currentRoom].game, uuidv4());
                }

                ws.send(JSON.stringify({ type: 'PLAYER_JOINED', id: playerId, roomId: currentRoom }));
                break;

            case 'MOVE':
                if (!playerEntity) return;
                const vel = playerEntity.getComponent('Velocity');
                if (!vel) return;

                const speed = 200;
                vel.dx = packet.position.dx * speed;
                vel.dy = packet.position.dy * speed;
                break;
        }
    });

    ws.on('close', () => {
        if (currentRoom) {
            roomManager.removePlayer(currentRoom, playerId);
        }
    });
});
