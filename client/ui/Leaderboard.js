export default class Leaderboard {
    constructor(ctx) {
        this.ctx = ctx;
        this.entries = [];
    }

    update(entries) {
        this.entries = entries;
    }

    draw() {
        this.ctx.fillStyle = '#fff';
        this.ctx.font = '16px Arial';
        this.ctx.fillText('Leaderboard:', 650, 30);
        this.entries.forEach((e, i) => {
            this.ctx.fillText(`${i + 1}. ${e.name} - ${e.score}`, 650, 50 + i * 20);
        });
    }
}
