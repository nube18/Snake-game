export default class MenuScene extends Phaser.Scene {
    constructor() {
        super({ key: 'MenuScene' });
    }

    preload() {
        // Cargar imagen de fondo
        this.load.image("fondoInicio", "assets/fondo_inicio.png");
    }

    create() {
        // Fondo en movimiento
        this.fondo = this.add.tileSprite(
            0, 0,
            this.sys.game.config.width,
            this.sys.game.config.height,
            "fondoInicio"
        ).setOrigin(0, 0);

        // Título pequeño
        this.title = this.add.text(
            this.sys.game.config.width / 2,
            60,
            'Juego de la Serpiente',
            { fontSize: '28px', fill: '#00ffff', stroke: '#000', strokeThickness: 3 }
        ).setOrigin(0.5);

        // Botón Jugar
        this.playButton = this.add.text(
            this.sys.game.config.width / 2,
            180,
            'Jugar',
            { fontSize: '26px', fill: '#00ff00', stroke: '#000', strokeThickness: 2 }
        ).setOrigin(0.5)
         .setInteractive()
         .on('pointerdown', () => this.scene.start('GameScene'));

        // Botón Instrucciones
        this.instructionsButton = this.add.text(
            this.sys.game.config.width / 2,
            280,
            'Instrucciones',
            { fontSize: '26px', fill: '#00ff00', stroke: '#000', strokeThickness: 2 }
        ).setOrigin(0.5)
         .setInteractive()
         .on('pointerdown', () => this.showInstructions());
    }

    update() {
        // Mover fondo lentamente
        if (this.fondo) this.fondo.tilePositionX += 0.5;
    }

    showInstructions() {
    // Ocultar menú
    this.title.setVisible(false);
    this.playButton.setVisible(false);
    this.instructionsButton.setVisible(false);

    const textos = [
        'Instrucciones del Juego:',
        '1. Mueve la serpiente con teclas o tocando la pantalla.',
        '2. Come la comida para crecer y aumentar puntuación.',
        '3. No chocarse contra ti mismo ni salir de la pantalla.',
        '4. Presiona ESPACIO para reiniciar después de perder.'
    ];

    this.instructionTexts = textos.map((texto, i) =>
        this.add.text(
            this.sys.game.config.width / 2,
            60 + i * 70,
            texto,
            {
                fontFamily: 'Arial',
                fontSize: i === 0 ? '28px' : '22px',
                fill: '#fff',
                stroke: '#000',
                strokeThickness: 3,
                wordWrap: { width: this.sys.game.config.width - 40 },
                align: 'center',
            }
        ).setOrigin(0.5, 0)
    );

    // Botón Volver
    this.backButton = this.add.text(
        this.sys.game.config.width / 2,
        500,
        'Volver',
        { fontFamily: 'Arial', fontSize: '26px', fill: '#0f0', stroke: '#000', strokeThickness: 3 }
    ).setOrigin(0.5)
     .setInteractive()
     .on('pointerdown', () => this.backToMenu());
}
    backToMenu() {
        // Mostrar menú principal
        this.title.setVisible(true);
        this.playButton.setVisible(true);
        this.instructionsButton.setVisible(true);

        // Ocultar instrucciones
        this.instructionTexts.forEach(t => t.destroy());
        this.backButton.destroy();
    }
}
