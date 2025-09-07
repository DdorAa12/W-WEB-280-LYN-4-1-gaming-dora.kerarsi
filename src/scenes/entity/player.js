import Phaser from "phaser";

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, ladders = []) {
        super(scene, x, y, "player_static");
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setScale(1.3);
        this.setSize(45, 45);
        this.setOffset(0, 0);

        this.cursors = scene.input.keyboard.createCursorKeys();
        this.ladders = ladders;

        // Animations
        scene.anims.create({ key: "idle", frames: [{ key: "player_static" }], frameRate: 1 });
        scene.anims.create({
            key: "walk_left",
            frames: [{ key: "player_left1" }, { key: "player_left2" }],
            frameRate: 6,
            repeat: -1
        });
        scene.anims.create({
            key: "walk_right",
            frames: [{ key: "player_right1" }, { key: "player_right2" }],
            frameRate: 6,
            repeat: -1
        });

        this.y += 15
    }

    // Détecte si on est sur une échelle
    checkLadder() {
        const playerRect = this.getBounds();

        console.log(playerRect)
        
        return this.ladders.find(ladder => Phaser.Geom.Rectangle.Overlaps(playerRect, ladder)) || null;
        console.log(ladder)
    }

    handleLadder(layers) {
        const ladder = this.checkLadder();
        const bgLayer = layers["bg"];

        // Tile sous le joueur pour savoir s'il y a un sol
        const tileBelow = bgLayer.getTileAtWorldXY(this.x, this.y + this.body.height / 2, true);
        const solidBelow = tileBelow && tileBelow.properties.collides;

        console.log(solidBelow, ladder)

        /*
        console.log(tileBelow, solidBelow)

        // Si on est sur l’échelle et pas de sol dessous
        if (ladder && !solidBelow) {
            // Centrer horizontalement
            this.x = ladder.x + ladder.width / 2;

            // Déplacement vertical
            if (this.cursors.up.isDown) this.setVelocityY(-150);
            else if (this.cursors.down.isDown) this.setVelocityY(150);
            else this.setVelocityY(0);

            this.anims.play("idle", true);
            return true; // on bloque gauche/droite
        }

        // Si sol en dessous ou échelle non détectée
        return false; // gauche/droite débloqué
        */
    }

    update(layers) {
        this.setVelocity(0);

        const onLadder = this.handleLadder(layers);

        if (this.cursors.left.isDown) {
            this.setVelocityX(-150);
            this.anims.play("walk_left", true);
        }
        if (this.cursors.right.isDown) {
            this.setVelocityX(150);
            this.anims.play("walk_right", true);
        }

        /*
        if (this.cursors.up.isDown) this.setVelocityY(-150);
        else if (this.cursors.down.isDown) this.setVelocityY(150);
        */

        /*
        // Gestion échelle
        const onLadder = this.handleLadder(layers);

        // Déplacement horizontal seulement si pas sur l'échelle
        if (!onLadder) {
            if (this.cursors.left.isDown) {
                this.setVelocityX(-150);
                this.anims.play("walk_left", true);
            } else if (this.cursors.right.isDown) {
                this.setVelocityX(150);
                this.anims.play("walk_right", true);
            } else {
                this.anims.play("idle", true);
            }

            // Descente si on est en haut d'une échelle
            if (this.cursors.down.isDown) {
                this.setVelocityY(150);
            }
        }
        */
    }
}
