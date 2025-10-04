class Entity {
    constructor(id) {
        this.id = id;
        this.components = {};
    }

    addComponent(name, component) {
        this.components[name] = component;
    }

    getComponent(name) {
        return this.components[name];
    }

    update(delta) {
        // Default empty update; systems will act on components
        // Don't forget to call super.update(delta)
        // in your own update function
    }
}

module.exports = Entity;
