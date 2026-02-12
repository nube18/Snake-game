export default class BootScene extends Phaser.Scene {
  constructor() {
    super("BootScene");
  }

  preload() {
    // Cargar imágenes desde la carpeta public/
    this.load.image("fondoInicio", "fondo_inicio.png");
  }

  create() {
    // Inicia la escena del menú principal
    this.scene.start("MenuScene");
  }
}




