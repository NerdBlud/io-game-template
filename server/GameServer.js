const { TICK_RATE } = require('../shared/Constants');
const PhysicsSystem = require('./systems/PhysicsSystem');
const CollisionSystem = require('./systems/CollisionSystem');

class GameServer {
    constructor() {
        this.entities = [];
        this.players = [];
        this.lastTick = Date.now();
        this.tickInterval = 1000 / TICK_RATE;
    }

    addEntity(entity) {
        this.entities.push(entity);
    }

    addPlayer(player) {
        this.players.push(player);
    }

    removePlayer(playerId) {
        this.players = this.players.filter(p => p.id !== playerId);
    }

    update() {
        const now = Date.now();
        const delta = (now - this.lastTick) / 1000;
        this.lastTick = now;

        PhysicsSystem.update(this.entities, delta);
        CollisionSystem.update(this.entities, this.players);

        const snapshot = this.entities.map(e => {
            const pos = e.getComponent('Position');
            return {
                id: e.id,
                x: pos ? pos.x : 0,
                y: pos ? pos.y : 0,
                type: e.getComponent('Collectible') ? 'collectible' : 'player'
            };
        });

        this.players.forEach(player => {
            if (player.ws.readyState === player.ws.OPEN) {
                player.ws.send(JSON.stringify({ type: 'STATE_UPDATE', entities: snapshot }));
            }
        });
    }

    start() {
        setInterval(() => this.update(), this.tickInterval);
    }
}

module.exports = GameServer;
