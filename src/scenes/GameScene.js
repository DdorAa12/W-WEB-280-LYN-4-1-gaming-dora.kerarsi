import Phaser from "phaser";
import Player from "./entity/player.js";
import Guard from "./entity/guard.js";
import Camera from "./entity/camera.js";

export default class GameScene extends Phaser.Scene {
    constructor(key, mapKey, mapJson) {
        super(key);
        this.mapKey = mapKey;   // clé preload
        this.mapJson = mapJson; // json brut importé
    }

    create() {
        this.hasGameOver = false;

        // Tiles & map
        const map = this.make.tilemap({ key: this.mapKey });
        const tilesets = map.tilesets.map(ts => map.addTilesetImage(ts.name, ts.name));

        this.layers = {};
        this.mapJson.layers.forEach(layerData => {
            if (layerData.type === "tilelayer") {
                const layer = map.createLayer(layerData.name, tilesets, 0, 0);
                layer.setCollisionByProperty({ collides: true });
                layer.setCollisionByProperty({ exit: 2 });
                this.layers[layerData.name] = layer;
                console.log("Layer added:", layer);
            }
        });


        this.ladders = [];
        this.stairs = [];
        const stairsLayer = map.getObjectLayer("stairs");
        if (stairsLayer) {
            stairsLayer.objects.forEach(obj => {
                if (obj.name === 'ladder') {
                    const rect = new Phaser.Geom.Rectangle(obj.x, obj.y, obj.width, obj.height);
                    this.ladders.push(rect);
                } else {
                    const rect = new Phaser.Geom.Rectangle(
                        obj.x,
                        obj.y,
                        obj.width,
                        obj.height
                    );

                    if (obj.properties) {
                        const properties = {};
                        obj.properties.forEach(prop => {
                            properties[prop.name] = prop.value;
                        });

                        this.stairs.push({
                            rect: rect,
                            properties: properties
                        });
                    }
                }
            });
        }
        

        this.gamePlay = [];
        const gP = map.getObjectLayer("gamePlay");
       gP.objects.forEach(obj => {
    if (obj.type === "coin") {
        const rect = new Phaser.Geom.Rectangle(obj.x, obj.y - obj.height, obj.width, obj.height);
        const coin = this.add.image(obj.x, obj.y, "coins"); 
        coin.setOrigin(0, 1);

        this.gamePlay.push({ coin, rect });

    } else if (obj.name === "butin") {
        const rect = new Phaser.Geom.Rectangle(obj.x, obj.y - obj.height, obj.width, obj.height);
        console.log("💰 Butin trouvé:", obj);

        const butin = this.add.image(obj.x, obj.y, "butin"); 
        butin.setOrigin(0, 1);

        this.gamePlay.push({ butin, rect });

    } else if (obj.type === "paper") {
        const rect = new Phaser.Geom.Rectangle(obj.x, obj.y - obj.height, obj.width, obj.height);
        console.log("📜 Paper trouvé:", obj);

        const paper = this.add.image(obj.x, obj.y, "paper"); 
        paper.setOrigin(0, 1);

        this.gamePlay.push({ paper, rect });
        }
        });


        if (this.physics.world.drawDebug) {
            const graphics = this.add.graphics();
            graphics.lineStyle(2, 0xff0000);
            this.ladders.forEach(rect => graphics.strokeRectShape(rect));
            this.stairs.forEach(stair => graphics.strokeRectShape(stair.rect));
            this.gamePlay.forEach(coin => graphics.strokeRectShape(coin.rect));
        }

        const startingLayer = this.mapJson.layers.find(l => l.name === "startingBlock");

        // Player spawn
        /*
        const startingLayer = map.getObjectLayer("startingBlock");
        const startingObj = startingLayer.objects.find(o => o.name === "starting");
        const startX = startingObj.x + startingObj.width/2 - (startingLayer.offsetx || 0);
        const startY = startingObj.y - startingObj.height/2 - (startingLayer.offsety || 0);
        */

        const startX = startingLayer.parallaxx;
        const startY = startingLayer.parallaxy;

        this.player = new Player(this, startX, startY, this.ladders, this.stairs);
        this.physics.add.collider(this.player, this.layers['bg']);

        // Coins
        this.coins = this.physics.add.group();
        this.coinsData.forEach(c => this.coins.create(c.x, c.y, "coin"));
        this.physics.add.overlap(this.player, this.coins, (p, coin) => coin.destroy());
        
        // Guards
        this.guards = this.add.group();
        this.guardsData.forEach(g => {
            const guard = new Guard(this, g.x, g.y, g.path);
            this.guards.add(guard);
            this.physics.add.collider(guard, this.layers['bg']);
        });

        // Cameras
        this.camerasGroup = this.physics.add.group();
        this.camerasData.forEach(c => {
            const cam = new Camera(this, c.x, c.y, c.texture, c.speed, c.visionWidth, c.visionHeight);
            this.camerasGroup.add(cam);
        });

        // Camera follow
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
        this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
        
        this.initLevel(map, tilesets);
    }

    update(time, delta) {
        this.player.update(this.layers);
        this.guards.getChildren().forEach(g => g.update());
        this.camerasGroup.getChildren().forEach(cam => {
            cam.preUpdate(time, delta);
            cam.drawDebug(this.debugGraphics);
        });
        
        this.dialogue.update();
    }

    gameOver() {
        alert("Game Over !");
        this.scene.start("LevelSelectScene");
    }
    
    initLevel(map, tilesets) {}
}
