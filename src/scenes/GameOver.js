export default class GameOver extends Phaser.Scene {
  constructor() {
    super("GameOver");
  }

  init(data) {
    this.score = data.score;
  }

  create() {
    this.add.text(120, 150, "GAME OVER", { fontSize: "28px", fill: "#fff" });
    this.add.text(140, 200, "Puntos: " + this.score, { fill: "#fff" });
    this.add.text(90, 250, "Pulsa R para reiniciar", { fill: "#fff" });

    this.input.keyboard.once("keydown-R", () => {
      this.scene.start("Juego");
    });
  }
}
