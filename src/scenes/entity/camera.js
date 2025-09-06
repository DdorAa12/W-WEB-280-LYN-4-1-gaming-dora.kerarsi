// CameraEntity.js
import Phaser from "phaser";

export default class CameraEntity extends Phaser.Physics.Arcade.Sprite {
    /**
     * scene : scène actuelle
     * x, y : position initiale
     * texture : image de la caméra
     * switchTime : temps avant de changer de direction (en secondes)
     * visionWidth : largeur du cône de vision
     * visionHeight : hauteur du cône de vision
     */
    constructor(scene, x, y, texture, switchTime = 2, visionWidth = 150, visionHeight = 50) {
        super(scene, x, y, texture);

        scene.add.existing(this);
        scene.physics.add.existing(this);
        this.setImmovable(true);
        this.setScale(1.5);

        this.direction = 1; // 1 = regarde à droite, -1 = regarde à gauche
        this.switchTime = switchTime;
        this.timer = 0;

        this.visionWidth = visionWidth;
        this.visionHeight = visionHeight;
        this.playerTimer = 0;
        this.playerInVision = false;

        this.graphics = scene.add.graphics();
    }

    preUpdate(time, delta) {
        super.preUpdate(time, delta);

        // Switch gauche/droite
        this.timer += delta / 1000;
        if (this.timer >= this.switchTime) {
            this.direction *= -1;
            this.timer = 0;
            
            if (this.direction === 1) {
                this.setTexture("camera_right");
            } else {
                this.setTexture("camera_left");
            }
        }

        // Détection joueur
        const player = this.scene.player;
        let visionStart = this.direction === 1 ? this.x : this.x - this.visionWidth;
        let visionEnd = this.direction === 1 ? this.x + this.visionWidth : this.x;
        let visionTop = this.y - this.visionHeight / 2;
        let visionBottom = this.y + this.visionHeight / 2;

        if (
            player.x >= visionStart &&
            player.x <= visionEnd &&
            player.y >= visionTop &&
            player.y <= visionBottom
        ) {
            this.playerInVision = true;
            this.playerTimer += delta / 1000;
            
            if (this.direction === 1) {
                this.setTexture("camera_right_red");
            } else {
                this.setTexture("camera_left_red");
            }

            if (this.playerTimer >= 4 && !this.scene.hasGameOver) {
                this.scene.hasGameOver = true;
                this.scene.gameOver();
            }
        } else {
            if (this.direction === 1) {
                this.setTexture("camera_right");
            } else {
                this.setTexture("camera_left");
            }

            this.playerInVision = false;
            this.playerTimer = 0;
        }

        this.drawDebug();
    }

    drawDebug() {
        if (!this.scene.physics.world.drawDebug) return

        this.graphics.clear();
        const color = this.playerInVision ? 0xff0000 : 0x00ff00;
        this.graphics.fillStyle(color, 0.3);
        this.graphics.lineStyle(2, color);

        if (this.direction === 1) {
            this.graphics.fillRect(this.x, this.y - this.visionHeight / 2, this.visionWidth, this.visionHeight);
            this.graphics.strokeRect(this.x, this.y - this.visionHeight / 2, this.visionWidth, this.visionHeight);
        } else {
            this.graphics.fillRect(this.x - this.visionWidth, this.y - this.visionHeight / 2, this.visionWidth, this.visionHeight);
            this.graphics.strokeRect(this.x - this.visionWidth, this.y - this.visionHeight / 2, this.visionWidth, this.visionHeight);
        }
    }

    // Permet de changer dynamiquement la largeur et la hauteur du cône
    setVisionSize(width, height) {
        this.visionWidth = width;
        this.visionHeight = height;
    }
}
