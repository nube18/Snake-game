import Phaser from "phaser";
import BootScene from "./scenes/BootScene.js";
import MenuScene from "./scenes/MenuScene.js";
import GameScene from "./scenes/GameScene.js"; // tu juego de la serpiente

const config = {
    type: Phaser.AUTO,
    width: 360,   // ancho base tipo móvil
    height: 640,  // alto base tipo móvil
    backgroundColor: "#000000",
    scene: [BootScene, MenuScene, GameScene],
    scale: {
        mode: Phaser.Scale.FIT,           // ajusta el juego proporcionalmente
        autoCenter: Phaser.Scale.CENTER_BOTH // centra el juego
    }
};

const game = new Phaser.Game(config);



