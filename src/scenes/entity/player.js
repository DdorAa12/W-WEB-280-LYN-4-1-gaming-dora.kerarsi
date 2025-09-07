import Phaser from "phaser";

export default class Player extends Phaser.Physics.Arcade.Sprite {
    constructor(scene, x, y, ladders = [], stairs = []) {
        super(scene, x, y, "player_static");
        scene.add.existing(this);
        scene.physics.add.existing(this);

        this.setCollideWorldBounds(true);
        this.setScale(1.3);
        this.setSize(45, 45);
        this.setOffset(0, 0);

        this.cursors = scene.input.keyboard.createCursorKeys();
        this.ladders = ladders;
        this.stairs = stairs;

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

    // Détecte si le joueur est sur une échelle
    checkLadder() {
        const playerRect = this.getBounds();
        return this.ladders.find(ladder => Phaser.Geom.Rectangle.Overlaps(playerRect, ladder)) || null;
    }

    checkLadderInBottom(margin = 5) {
        const playerRect = this.getBounds();

        const detectionRect = new Phaser.Geom.Rectangle(
            playerRect.x,
            playerRect.y + playerRect.height,
            playerRect.width,
            margin
        );

        return this.ladders.find(ladder => Phaser.Geom.Rectangle.Overlaps(detectionRect, ladder)) || null;
    }


    // Gestion de l’échelle
    handleLadder(layers) {
        const ladder = this.checkLadder();
        const ladderBottom = this.checkLadderInBottom();

        const bgLayer = layers["bg"];
        const tileBelow = bgLayer.getTileAtWorldXY(this.x, this.y + this.body.height / 2, true);
        const solidBelow = tileBelow && tileBelow.properties.collides;

        if (ladderBottom) {
            if (this.cursors.down.isDown) this.setVelocityY(150);
        }

        if (solidBelow && ladder) {
            if (this.cursors.up.isDown) this.setVelocityY(-150);
        }

        if (!solidBelow && ladder) {
            this.x = ladder.x + ladder.width / 2;

            if (this.cursors.up.isDown) this.setVelocityY(-150);
            else if (this.cursors.down.isDown) this.setVelocityY(150);

            return true
        }

        return false; // Déplacement horizontal normal
    }

    checkStairs() {
        const playerRect = this.getBounds();
        return this.stairs.find(stair => Phaser.Geom.Rectangle.Overlaps(playerRect, stair.rect)) || null;
    }

    handleStairs(layers) {
        const stair = this.checkStairs()
        
        if (stair) {

            console.log(stair.properties)

            if (stair.properties.exit) {
                const hasExit = this.stairs.find(stair => {
                    console.log(stair.id, stair.properties.exit)
                    return stair.id == stair.properties.exit
                });

                if (hasExit) {
                    if (this.cursors.up.isDown) {
                        this.x = hasExit.rect.centerX
                        this.y = hasExit.rect.centerY
                    };
                }
            }
        }
    }

    update(layers) {
        this.setVelocity(0);

        this.handleStairs(layers)

        const onLadder = this.handleLadder(layers);

        // Déplacement horizontal uniquement si pas sur échelle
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
