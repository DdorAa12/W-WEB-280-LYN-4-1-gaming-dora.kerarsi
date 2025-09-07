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
        
        const startingLayer = this.mapJson.layers.find(l => l.name === "startingBlock");
        this.player = new Player(this, startingLayer?.parallaxx || 0, startingLayer?.parallaxy || 0, this.ladders, this.stairs);
        this.physics.add.collider(this.player, this.layers['bg']);

        this.coins = this.physics.add.group();
        this.butins = this.physics.add.group();
        this.papers = this.physics.add.group();
        this.doors = [];
        const gP = map.getObjectLayer("gamePlay");
        gP?.objects.forEach(obj => {
            if (obj.type === "coin") {
                const coin = this.physics.add.image(obj.x, obj.y, "coins");
                coin.setOrigin(0, 1);

                this.coins.add(coin);

                this.physics.add.overlap(this.player, coin, (player, coin) => {
                    coin.destroy();
                });
            } else if(obj.name === "butin"){
                const butin = this.add.image(obj.x, obj.y, "butin"); 
                butin.setOrigin(0, 1);

                this.butins.add(butin);

                this.physics.add.overlap(this.player, butin, (player, butin) => {
                    butin.destroy();
                });
            } else if (obj.type === "paper") {
                const paper = this.add.image(obj.x, obj.y, "paper"); 
                paper.setOrigin(0, 1);
                
                this.papers.add(paper)

                this.physics.add.overlap(this.player, paper, (player, butin) => {

                });
            } else if (obj.name === "door") {
                const door = this.physics.add.sprite(
                    obj.x + obj.width / 2,
                    obj.y + obj.height / 2,
                    null
                );
                door.setSize(obj.width, obj.height);
                door.setOrigin(0.5, 0.5);
                door.setVisible(false);
                door.setImmovable(true);
                door.body.setAllowGravity(false);
                door.locked = true;

                this.doors = this.doors || [];
                this.doors.push(door);

                this.physics.add.collider(this.player, door, () => {
                    if (door.locked) {
                        console.log("La porte est verrouillée !");
                        if (this.player.cursors.up.isDown) {
                            console.log('Déverrouillage de la porte !');
                            door.locked = false;
                            door.body.checkCollision.none = true;
                        }
                    }
                });
            }


        });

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

        
        if (this.physics.world.drawDebug) {
            const graphics = this.add.graphics();
            graphics.lineStyle(2, 0xff0000);
            this.ladders.forEach(rect => graphics.strokeRectShape(rect));
            this.stairs.forEach(stair => graphics.strokeRectShape(stair.rect));
        }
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
