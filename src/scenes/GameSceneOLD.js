import Phaser from "phaser";

export default class GameScene extends Phaser.Scene {
    constructor() {
        super("GameScene");
    }

    init(data) {
        this.level = data.level || 1;
    }

    preload() {
        this.load.image("tiles", "./assets/interiors.png");
        this.load.tilemapTiledJSON("map", "./assets/map.json");

        /*
        this.load.image("player", "./assets/bob_static.png");
        this.load.image("guard", "./assets/guard.png");
        this.load.image("camera", "./assets/camera.png");
        this.load.image("coin", "./assets/coin.png");
        */
    }

    create() {
        const { width, height } = this.scale;

        const map = this.make.tilemap({ key: "map1" });
        const ts1 = map.addTilesetImage("interiors", "interiors");
        const ts2 = map.addTilesetImage("textures_02_08_25", "textures_02_08_25");
        const ts3 = map.addTilesetImage("BRICK_1A", "BRICK_1A");
        const ts4 = map.addTilesetImage("BRICK_3B", "BRICK_3B");
        const ts5 = map.addTilesetImage("BRICK_3D", "BRICK_3D");
        const ts6 = map.addTilesetImage("BRICK_6D", "BRICK_6D");
        const ts7 = map.addTilesetImage("WOOD_1C", "WOOD_1C");
        const ts8 = map.addTilesetImage("PAPER_1F", "PAPER_1F");
        const ts9 = map.addTilesetImage("PAPER_1E", "PAPER_1E");

        this.layer = map.createLayer("bg", [ts1, ts2, ts3, ts4, ts5, ts6, ts7, ts8, ts9], 0, 0);

        this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

        // Joueur
        this.player = this.physics.add.sprite(0, 0, "player");
        this.player.setScale(1.3);
        this.player.setSize(45, 45);
        this.player.setOffset(0, 0);
        this.player.setCollideWorldBounds(true);

        
        this.anims.create({
            key: "idle",
            frames: [{ key: "player_static" }],
            frameRate: 1
        });

        this.anims.create({
            key: "walk_left",
            frames: [
                { key: "player_left1" },
                { key: "player_left2" }
            ],
            frameRate: 6,
            repeat: -1
        });

        this.anims.create({
            key: "walk_right",
            frames: [
                { key: "player_right1" },
                { key: "player_right2" }
            ],
            frameRate: 6,
            repeat: -1
        });
        

        // La caméra suit le joueur
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1); // lerp pour smooth follow


        // Clavier
        this.cursors = this.input.keyboard.createCursorKeys();

        // Gardes
        this.guards = this.physics.add.group();
        const guard = this.guards.create(300, 200, "guard");
        guard.patrolPath = [ { x: 300, y: 200 }, { x: 500, y: 200 } ];
        guard.speed = 150;
        guard.currentTarget = 0;

        // Caméras
        this.camerasGroup = this.physics.add.group();
        this.camerasGroup.create(400, 150, "camera");

        // Collectables
        this.coins = this.physics.add.group();
        this.coins.create(200, 150, "coin");

        this.layer.setCollisionByProperty({ collides: true });
        this.physics.add.collider(this.player, this.layer);

        // Overlaps
        this.physics.add.overlap(this.player, this.coins, this.collectCoin, null, this);
        this.physics.add.overlap(this.player, this.guards, this.gameOver, null, this);
        this.physics.add.overlap(this.player, this.camerasGroup, this.gameOver, null, this);

        this.score = 0;

        this.debugGraphics = this.add.graphics();
        this.debugGraphics.lineStyle(2, 0xff0000);
        
        this.fpsText = this.add.text(10, 10, '', { fontSize: '16px', fill: '#00ff00' });
    }

    update() {
        this.fpsText.setText(`FPS: ${Math.floor(this.game.loop.actualFps)}`);
        
        this.player.setVelocity(0);

        const tile = this.layer.getTileAtWorldXY(this.player.x, this.player.y, true);
        const onLadder = tile && tile.properties.ladder;

        if (this.cursors.left.isDown) {
            this.player.setVelocityX(-150);
            this.player.anims.play("walk_left", true);
        } else if (this.cursors.right.isDown) {
            this.player.setVelocityX(150);
            this.player.anims.play("walk_right", true);
        } else {
            this.player.anims.play("idle", true);
        }

        //if (onLadder) {
            if (this.cursors.up.isDown) this.player.setVelocityY(-150);
            if (this.cursors.down.isDown) this.player.setVelocityY(150);
        //}

        this.guards.getChildren().forEach(guard => {
            const target = guard.patrolPath[guard.currentTarget];
            const dx = target.x - guard.x;
            const dy = target.y - guard.y;
            const dist = Math.sqrt(dx*dx + dy*dy);
            if(dist < 5) guard.currentTarget = (guard.currentTarget + 1) % guard.patrolPath.length;
            else guard.setVelocity(dx*guard.speed/dist, dy*guard.speed/dist);
        });

        this.debugGraphics.clear();
        this.debugGraphics.lineStyle(2, 0xff0000);
        this.debugGraphics.strokeRect(
            this.player.body.x,
            this.player.body.y,
            this.player.body.width,
            this.player.body.height
        );
        this.guards.getChildren().forEach(guard => {
            this.debugGraphics.strokeRect(
                guard.body.x,
                guard.body.y,
                guard.body.width,
                guard.body.height
            );
        });
        this.coins.getChildren().forEach(coin => {
            this.debugGraphics.strokeRect(
                coin.body.x,
                coin.body.y,
                coin.body.width,
                coin.body.height
            );
        });
        this.camerasGroup.getChildren().forEach(cam => {
            this.debugGraphics.strokeRect(
                cam.body.x,
                cam.body.y,
                cam.body.width,
                cam.body.height
            );
        });
    }

    collectCoin(player, coin) {
        coin.destroy();
        this.score += 10;
    }

    gameOver() {
        this.scene.start("LevelSelectScene");
        alert("Game Over !");
    }
}
