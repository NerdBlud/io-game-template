export default class Renderer {
    constructor(canvas) {
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
    }

    clear() {
        this.ctx.fillStyle = '#111';
        this.ctx.fillRect(0, 0, this.width, this.height);
    }

    drawEntities(entities) {
        entities.forEach(e => {
            this.ctx.beginPath();
            if (e.type === 'player') {
                this.ctx.fillStyle = '#0f0';
                this.ctx.arc(e.x, e.y, 10, 0, Math.PI * 2);
            } else if (e.type === 'collectible') {
                this.ctx.fillStyle = '#ff0';
                this.ctx.arc(e.x, e.y, 7, 0, Math.PI * 2);
            }
            this.ctx.fill();
        });
    }

    drawScore(score) {
        this.ctx.fillStyle = '#fff';
        this.ctx.font = '20px Arial';
        this.ctx.fillText(`Score: ${score}`, 10, 30);
    }
}
