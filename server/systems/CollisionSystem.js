const { Collectible } = require('../../shared/Components');
const ScoreSystem = require('./ScoreSystem');

class CollisionSystem {
    static update(entities, players) {
        const collectibles = entities.filter(e => e.getComponent('Collectible'));

        players.forEach(player => {
            const playerPos = player.entity.getComponent('Position');
            if (!playerPos) return;

            collectibles.forEach(item => {
                const itemPos = item.getComponent('Position');
                const dx = playerPos.x - itemPos.x;
                const dy = playerPos.y - itemPos.y;
                const distance = Math.sqrt(dx*dx + dy*dy);
                if (distance < 15) { // collision radius
                    // Add score
                    ScoreSystem.addScore(player, item.getComponent('Collectible').value);
                    // Remove collectible from entities
                    const index = entities.indexOf(item);
                    if (index > -1) entities.splice(index, 1);
                }
            });
        });
    }
}

module.exports = CollisionSystem;
