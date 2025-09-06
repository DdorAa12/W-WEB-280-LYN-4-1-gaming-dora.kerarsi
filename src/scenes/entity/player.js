import Phaser from "phaser";

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, "player_static");
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setScale(1.3);
        this.setSize(45, 45);
        this.setOffset(0, 0);

        this.cursors = scene.input.keyboard.createCursorKeys();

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
    }

    /**
     * Gère le mouvement vertical sur les zones comme l'échelle
     */
    handleVerticalMovement(layers) {
        const ladderLayer = layers["furnitures"];
        const bgLayer = layers["bg"];

        const tile = ladderLayer.getTileAtWorldXY(this.x, this.y, true);
        const tileLadderBelow = ladderLayer.getTileAtWorldXY(this.x, this.y + this.body.height / 2, true);
        const tileBelow = bgLayer.getTileAtWorldXY(this.x, this.y + this.body.height / 2, true);

        const onLadder = tile && tile.properties.exit === 2;
        const onLadderBottom = tileLadderBelow && tileLadderBelow.properties.exit === 2;
        const solidBelow = tileBelow && tileBelow.properties.collides;

        // Si le joueur est sur l’échelle (ou devant)
        if (onLadder && !solidBelow) {
            // Centrage horizontal sur l'échelle
            this.x = tile.getCenterX();

            // Déplacement vertical
            if (this.cursors.up.isDown) this.setVelocityY(-150);
            else if (this.cursors.down.isDown) this.setVelocityY(150);
            else this.setVelocityY(0);

            // Animation
            this.anims.play("idle", true);

            return true; // On est sur l'échelle
        }

        // Si on est juste en bas ou en haut de l’échelle
        if (this.cursors.up.isDown && onLadder) this.setVelocityY(-150);
        if (this.cursors.down.isDown && onLadderBottom) this.setVelocityY(150);

        return false; // Pas sur l'échelle
    }

    update(layers) {
        this.setVelocity(0);

        // Gestion verticale et centrage si sur échelle
        const onLadder = this.handleVerticalMovement(layers);

        // Déplacement horizontal seulement si pas bloqué par échelle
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
        }
    }
}
