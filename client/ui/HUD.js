export default class HUD {
    constructor(ctx) {
        this.ctx = ctx;
    }

    drawScore(score) {
        this.ctx.fillStyle = '#fff';
        this.ctx.font = '20px Arial';
        this.ctx.fillText(`Score: ${score}`, 10, 30);
    }

    drawMessage(msg) {
        this.ctx.fillStyle = '#fff';
        this.ctx.font = '18px Arial';
        this.ctx.fillText(msg, 10, 60);
    }
}
