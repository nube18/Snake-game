export default class GameScene extends Phaser.Scene {
    constructor() {
        super('GameScene');
    }

    create() {
        // Tamaño de los bloques
        this.size = 20;

        // Serpiente: empieza con un bloque
        this.snake = [{ x: 5, y: 5 }];
        this.dir = 'RIGHT'; // dirección inicial
        this.score = 0;

        // Comida en posición aleatoria
        this.food = this.randomFood();

        // Texto de puntuación
        this.scoreText = this.add.text(10, 10, 'Puntuación: 0', { fontSize: '24px', fill: '#fff' });

        // Guardar posición del clic o toque
        this.input.on('pointerdown', p => { this.pointerX = p.x; this.pointerY = p.y; });
        this.input.on('pointermove', p => { if (p.isDown) { this.pointerX = p.x; this.pointerY = p.y; } });

        // Mover la serpiente cada 300ms
        this.moveEvent = this.time.addEvent({ delay: 300, callback: this.moveSnake, callbackScope: this, loop: true });

        // Dibujar inicial
        this.drawSnake();
        this.drawFood();
    }

    moveSnake() {
        // Cambiar dirección según posición del puntero
        if (this.pointerX !== undefined) {
            let head = this.snake[0];
            let dx = this.pointerX - (head.x * this.size + this.size/2);
            let dy = this.pointerY - (head.y * this.size + this.size/2);
            if (Math.abs(dx) > Math.abs(dy)) this.dir = dx > 0 ? 'RIGHT' : 'LEFT';
            else this.dir = dy > 0 ? 'DOWN' : 'UP';
        }

        // Nueva cabeza
        let head = { ...this.snake[0] };
        if (this.dir === 'RIGHT') head.x++;
        if (this.dir === 'LEFT') head.x--;
        if (this.dir === 'UP') head.y--;
        if (this.dir === 'DOWN') head.y++;

        // Colisiones con bordes
        let maxX = Math.floor(this.sys.game.config.width / this.size);
        let maxY = Math.floor(this.sys.game.config.height / this.size);
        if (head.x < 0 || head.x >= maxX || head.y < 0 || head.y >= maxY) return this.gameOver();

        // Colisión con el cuerpo
        if (this.snake.some(s => s.x === head.x && s.y === head.y)) return this.gameOver();

        this.snake.unshift(head);

        // Comer comida
        if (head.x === this.food.x && head.y === this.food.y) {
            this.score++;
            this.scoreText.setText('Puntuación: ' + this.score);
            this.food = this.randomFood();
        } else {
            this.snake.pop(); // quitar cola si no comió
        }

        this.drawSnake();
        this.drawFood();
    }

    drawSnake() {
        if (this.snakeRects) this.snakeRects.forEach(r => r.destroy());
        this.snakeRects = [];
        this.snake.forEach(s => {
            this.snakeRects.push(this.add.rectangle(s.x*this.size+this.size/2, s.y*this.size+this.size/2, this.size, this.size, 0x00ff00));
        });
    }

    drawFood() {
        if (this.foodRect) this.foodRect.destroy();
        this.foodRect = this.add.rectangle(this.food.x*this.size+this.size/2, this.food.y*this.size+this.size/2, this.size, this.size, 0xff0000);
    }

    randomFood() {
        let maxX = Math.floor(this.sys.game.config.width / this.size)-1;
        let maxY = Math.floor(this.sys.game.config.height / this.size)-1;
        return { x: Phaser.Math.Between(0, maxX), y: Phaser.Math.Between(0, maxY) };
    }

    gameOver() {
        this.moveEvent.remove(false);
        this.add.text(this.sys.game.config.width/2, this.sys.game.config.height/2, 
            `¡Has Perdido!\nPuntuación: ${this.score}`, 
            { fontSize: '32px', fill: '#ff0000', align: 'center' }
        ).setOrigin(0.5);

        // Reiniciar con ESPACIO
        this.input.keyboard.once('keydown-SPACE', () => this.scene.restart());
    }
}
