class ScoreSystem {
    static initPlayer(player) {
        player.score = 0;
    }

    static addScore(player, points) {
        player.score += points;
    }
}

module.exports = ScoreSystem;
