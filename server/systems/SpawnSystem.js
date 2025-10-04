const { Position, Collectible } = require('../../shared/Components');

class SpawnSystem {
    static spawnEntity(game, id, isCollectible = false) {
        const entity = {
            id,
            components: {
                Position: new Position(Math.random() * 500, Math.random() * 500)
            },
            update() {}
        };

        if (isCollectible) {
            entity.addComponent('Collectible', new Collectible());
        }

        game.addEntity(entity);
        return entity;
    }
}

module.exports = SpawnSystem;
