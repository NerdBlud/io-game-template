class PhysicsSystem {
    static update(entities, delta) {
        entities.forEach(entity => {
            const pos = entity.getComponent('Position');
            const vel = entity.getComponent('Velocity');
            if (pos && vel) {
                pos.x += vel.dx * delta;
                pos.y += vel.dy * delta;
            }
        });
    }
}

module.exports = PhysicsSystem;
