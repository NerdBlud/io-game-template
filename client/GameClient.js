import Renderer from './Renderer.js';
import InputManager from './InputManager.js';

const canvas = document.getElementById('gameCanvas');
const renderer = new Renderer(canvas);
const input = new InputManager();

const ws = new WebSocket('ws://localhost:3000');
let entities = [];
let playerId = null;

ws.onopen = () => ws.send(JSON.stringify({ type: 'JOIN_ROOM' }));

ws.onmessage = (message) => {
    const packet = JSON.parse(message.data);
    switch (packet.type) {
        case 'PLAYER_JOINED': playerId = packet.id; break;
        case 'STATE_UPDATE': entities = packet.entities; break;
    }
};

function gameLoop() {
    const dir = input.getDirection();
    if (playerId && (dir.dx !== 0 || dir.dy !== 0)) {
        ws.send(JSON.stringify({ type: 'MOVE', position: dir }));
    }

    renderer.clear();
    renderer.drawEntities(entities);
    requestAnimationFrame(gameLoop);
}

gameLoop();

window.addEventListener('keydown', e => input.keys[e.key] = true);
window.addEventListener('keyup', e => input.keys[e.key] = false);