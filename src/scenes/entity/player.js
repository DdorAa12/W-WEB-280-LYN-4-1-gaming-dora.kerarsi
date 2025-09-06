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

        // Animations
        scene.anims.create({
            key: "idle",
            frames: [{ key: "player_static" }],
            frameRate: 1
        });

        scene.anims.create({
            key: "walk_left",
            frames: [
                { key: "player_left1" },
                { key: "player_left2" }
            ],
            frameRate: 6,
            repeat: -1
        });

        scene.anims.create({
            key: "walk_right",
            frames: [
                { key: "player_right1" },
                { key: "player_right2" }
            ],
            frameRate: 6,
            repeat: -1
        });

        this.cursors = scene.input.keyboard.createCursorKeys();
    }

    update(layers) {
        this.setVelocity(0);

        const ladderLayer = layers["furnitures"];
        const bgLayer = layers["bg"];

        const tile = ladderLayer.getTileAtWorldXY(this.x, this.y, true);
        const tileLadderBelow = ladderLayer.getTileAtWorldXY(this.x, this.y + this.body.height / 2, true);

        const tileBelow = bgLayer.getTileAtWorldXY(this.x, this.y + this.body.height / 2, true);

        const onladderBottom = tileLadderBelow && tileLadderBelow.properties.exit === 2;
        const onLadder = tile && tile.properties.exit === 2;
        const solidBelow = tileBelow && tileBelow.properties.collides;

        if (onLadder && !solidBelow) {
            this.x = tile.getCenterX();

            if (this.cursors.up.isDown) this.setVelocityY(-150);
            if (this.cursors.down.isDown) this.setVelocityY(150);

            this.anims.play("idle", true);
        } else {
            if (this.cursors.left.isDown) {
                this.setVelocityX(-150);
                this.anims.play("walk_left", true);
            } else if (this.cursors.right.isDown) {
                this.setVelocityX(150);
                this.anims.play("walk_right", true);
            } else {
                this.anims.play("idle", true);
            }

            if (this.cursors.up.isDown && onLadder) this.setVelocityY(-150);
            if (this.cursors.down.isDown && onladderBottom) this.setVelocityY(150);
        }
    }



}
