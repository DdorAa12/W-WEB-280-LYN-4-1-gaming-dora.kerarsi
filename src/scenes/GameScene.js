import Phaser from "phaser";
import Player from "./entity/player.js";
import Guard from "./entity/guard.js";
import CameraEntity from './entity/camera.js';


import mapJson from "../assets/map/map1.json";

export default class GameScene extends Phaser.Scene {
    constructor() {
        super("GameScene");
    }

    create() {
        this.hasGameOver = false;

        const map = this.make.tilemap({ key: "map1" });

        const tilesets = map.tilesets.map((ts) => map.addTilesetImage(ts.name, ts.name));

        this.layers = {};

        mapJson.layers.forEach((layerData) => {
            if (layerData.type === "tilelayer") {
                const layer = map.createLayer(layerData.name, tilesets, 0, 0);

                layer.setCollisionByProperty({ collides: true });
                layer.setCollisionByProperty({ exit: 2 });
                
                this.layers[layerData.name] = layer;
                console.log("✅ Layer créé:", layerData.name, layerData.properties?.collides);
            }

            if (layerData.type === "objectgroup") {
                console.log("📦 Object Layer détecté:", layerData.name, layerData.objects);
            }
        });



        // Player

        this.player = new Player(this, 97, 416);
        this.physics.add.collider(this.player, this.layers['bg']);
        /*
        for (const layerName in this.layers) {
            this.physics.add.collider(this.player, this.layers[layerName]);
        }
            */

        // Guards
        this.guards = this.add.group();
        /*
        const guard1 = new Guard(this, 300, 200, [{x:300,y:200},{x:500,y:200}]);
        this.guards.add(guard1);
        this.physics.add.collider(guard1, this.layer);
        */

        const guard2 = new Guard(this, 300, 600, [ { x:300,y:600}, {x:500,y:600} ]);
        this.guards.add(guard2);
        this.physics.add.collider(guard2, this.layer);

        // Coins
        this.coins = this.physics.add.group();
        this.coins.create(200, 150, "coin");
        this.physics.add.overlap(this.player, this.coins, (player, coin) => {
            coin.destroy();
        });

        // Camera
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
        this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

        // Debug
        this.debugGraphics = this.add.graphics();
        this.debugGraphics.lineStyle(2, 0xff0000);


        this.camerasGroup = this.physics.add.group();
        const camera1 = new CameraEntity(this, 400, 150, "camera", 5, 100);
        this.camerasGroup.add(camera1);

        this.guards.getChildren().forEach(guard => {
            this.physics.add.overlap(this.player, guard, () => {
                gameOver()
            });
        });
    }

    update(time, delta) {
        this.player.update(this.layers);
        this.guards.getChildren().forEach(g => g.update());
        this.camerasGroup.getChildren().forEach(cam => {
            cam.preUpdate(time, delta); // update de la caméra
            cam.drawDebug(this.debugGraphics);
        });

        // Hitbox debug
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
    }

    gameOver() {
        this.scene.start("LevelSelectScene");
        alert("Game Over !");
    }
}
