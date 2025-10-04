const { v4: uuidv4 } = require('uuid');
const GameServer = require('./GameServer');

class RoomManager {
    constructor() {
        this.rooms = {};
    }

    createRoom() {
        const roomId = uuidv4();
        this.rooms[roomId] = { game: new GameServer(), players: [] };
        this.rooms[roomId].game.start();
        return roomId;
    }

    addPlayer(roomId, player) {
        if (!this.rooms[roomId]) return false;
        this.rooms[roomId].players.push(player);
        return true;
    }

    removePlayer(roomId, playerId) {
        if (!this.rooms[roomId]) return;
        this.rooms[roomId].players = this.rooms[roomId].players.filter(p => p.id !== playerId);
    }
}

module.exports = RoomManager;
