// shared/Components.js
class Component {}
class Position extends Component { constructor(x=0,y=0){ super(); this.x=x; this.y=y; } }
class Velocity extends Component { constructor(dx=0,dy=0){ super(); this.dx=dx; this.dy=dy; } }
class Health extends Component { constructor(value=100){ super(); this.value=value; } }
module.exports = { Component, Position, Velocity, Health };

class Collectible extends Component {
    constructor(value = 1) {
        super();
        this.value = value;
    }
}

module.exports = { Component, Position, Velocity, Health, Collectible };
