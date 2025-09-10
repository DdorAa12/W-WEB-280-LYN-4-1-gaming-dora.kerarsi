import Phaser from "phaser";
import Player from "./entity/player.js";
import Guard from "./entity/guard.js";
import Camera from "./entity/camera.js";

export default class GameScene extends Phaser.Scene {
    constructor(key, mapKey, mapJson) {
        super(key);
        this.mapKey = mapKey;
        this.mapJson = mapJson;
        this.hasButin = false;
        this.spawnPoint = null;
        this.coinsInBag = 0;
    }

    create() {
        this.hasGameOver = false;

        const map = this.make.tilemap({ key: this.mapKey });
        const tilesets = map.tilesets.map(ts => map.addTilesetImage(ts.name, ts.name));

        this.layers = {};
        this.mapJson.layers.forEach(layerData => {
            if (layerData.type === "tilelayer") {
                const layer = map.createLayer(layerData.name, tilesets, 0, 0);
                layer.setCollisionByProperty({ collides: true });
                layer.setCollisionByProperty({ exit: 2 });
                this.layers[layerData.name] = layer;
            }
        });

        this.ladders = [];
        this.stairs = [];
        const stairsLayer = map.getObjectLayer("stairs");
        if (stairsLayer) {
            stairsLayer.objects.forEach(obj => {
                const rect = new Phaser.Geom.Rectangle(obj.x, obj.y, obj.width, obj.height);
                if (obj.name === "ladder") {
                    this.ladders.push(rect);
                } else {
                    const properties = {};
                    obj.properties?.forEach(prop => (properties[prop.name] = prop.value));
                    this.stairs.push({ rect, properties });
                }
            });
        }

        const startingLayer = this.mapJson.layers.find(l => l.name === "startingBlock");
        console.log("startingLayer", startingLayer.objects[0]);
        const startPointObj =  startingLayer.objects[0];
        this.spawnPoint = {
            x: startPointObj?.x || 0,
            y: startPointObj?.y || 0
        };
        this.player = new Player(
            this,
            this.spawnPoint.x,
            this.spawnPoint.y,
            this.ladders,
            this.stairs
        );
        this.physics.add.collider(this.player, this.layers["bg"]);
        this.player.setDepth(10);


        this.coins = this.physics.add.group();
        this.butins = this.physics.add.group();
        this.papers = this.physics.add.group();
        this.doors = [];

        const gP = map.getObjectLayer("gamePlay");
        gP?.objects.forEach(obj => {
            if (obj.type === "coin") {
                const coin = this.physics.add.image(obj.x, obj.y, "coins").setOrigin(0, 1);
                this.coins.add(coin);
                this.physics.add.overlap(this.player, coin, (player, coin) => {
                    coin.destroy()
                    this.coinsInBag += 1
                });
            } else if (obj.name === "butin") {
                const butin = this.add.image(obj.x, obj.y, "butin").setOrigin(0, 1);
                this.butins.add(butin);

                this.physics.add.overlap(this.player, butin, (player, b) => {
                    b.destroy();
                    this.hasButin = true;
                    console.log("Butin récupéré !");
                });
            } else if (obj.type === "paper") {
                const paper = this.physics.add.image(obj.x, obj.y, "paper").setOrigin(0, 1);
                this.papers.add(paper);

                let props = {};
                obj.properties?.forEach(p => (props[p.name] = p.value));
                paper.properties = props;
            } else if (obj.name === "door") {
                const door = this.physics.add.sprite(
                    obj.x + obj.width / 2,
                    obj.y + obj.height / 2
                );
                door.setSize(obj.width, obj.height);
                door.setOrigin(0.5);
                door.setVisible(false);
                door.setImmovable(true);
                door.body.setAllowGravity(false);
                door.locked = true;

                this.doors.push(door);

                this.physics.add.collider(this.player, door);
            }
        });

        this.guards = this.add.group();
        this.guardsData?.forEach(g => {
            const guard = new Guard(this, g.x, g.y, g.path, g.speed);
            this.guards.add(guard);
            this.physics.add.collider(guard, this.layers["bg"]);
        });

        this.camerasGroup = this.physics.add.group();
        this.camerasData?.forEach(c => {
            const cam = new Camera(
                this,
                c.x,
                c.y,
                c.texture,
                c.speed,
                c.visionWidth,
                c.visionHeight
            );
            this.camerasGroup.add(cam);
        });
        
        this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
        this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

        this.initLevel(map, tilesets);
    }

    handlePaper(paper) {
        if (paper.read) return

        if (paper.properties && paper.properties.result) {
            this.showPaperUI(paper, paper.properties.instruction, paper.properties.result);
        } else {
            this.showPaperUI(paper, paper.properties.instruction, null);
        }
    }

    showPaperUI(paper, instruction, result) {
        if (this.currentPaperUI) return;

        const html = `
            <div style="background:#222;padding:20px;border-radius:10px;color:white;font-family:sans-serif;width:300px;">
                <p>${instruction}</p>
                ${result ? '<input type="text" id="paper-input" style="width:100%;padding:5px;" />' : ""}
                ${result ? '<button id="paper-btn" style="margin-top:10px;width:100%;padding:5px;">Valider</button>' : ""}
            </div>
        `;

        this.currentPaperUI = this.add.dom(this.cameras.main.centerX, this.cameras.main.centerY).createFromHTML(html);
        this.currentPaperUI.setScrollFactor(0);

        if (result) {
            const input = this.currentPaperUI.getChildByID("paper-input");
            const btn = this.currentPaperUI.getChildByID("paper-btn");

            btn.onclick = () => {
                const answer = input.value.trim().toLowerCase();
                if (answer === result.toLowerCase()) {
                    alert("Bonne réponse ! La porte est déverrouillée.");
                    paper.read = true
                    this.unlockDoor();
                    this.hidePaperUI();
                } else {
                    alert("Mauvaise réponse !");
                }
            };
        }
    }

    hidePaperUI() {
        if (this.currentPaperUI) {
            this.currentPaperUI.destroy();
            this.currentPaperUI = null;
        }
    }

    unlockDoor() {
        if (this.doors.length > 0) {
            const door = this.doors[0];
            door.locked = false;
            door.body.checkCollision.none = true;
            console.log("Porte déverrouillée !");
        }
    }

    update(time, delta) {
        this.player.update(this.layers);

        let nearPaper = null;
        this.papers.getChildren().forEach(paper => {
            const dist = Phaser.Math.Distance.Between(this.player.x, this.player.y, paper.x, paper.y);
            if (dist < 50) {
                nearPaper = paper;
            }
        });

        if (nearPaper) {
            this.handlePaper(nearPaper);
        } else {
            this.hidePaperUI();
        }

        if (this.hasButin && this.spawnPoint) {
            const distToSpawn = Phaser.Math.Distance.Between(
                this.player.x,
                this.player.y,
                this.spawnPoint.x,
                this.spawnPoint.y
            );
            if (distToSpawn < 50) {
                this.gameWin();
            }
        }

        this.guards.getChildren().forEach(g => g.update());
        this.camerasGroup.getChildren().forEach(cam => {
            cam.preUpdate(time, delta);
            cam.drawDebug?.(this.debugGraphics);
        });

        this.dialogue?.update();
    }

    gameOver() {
        alert("Game Over !");
        this.scene.start("LevelSelectScene");
    }

    gameWin() {
        alert(
            "Victoire ! Vous avez ramené le butin au spawn" +
            "\nVous avez récupéré : " + this.coinsInBag + " coins"
        );
        this.scene.start("LevelSelectScene");
        this.hasButin = false;
        this.coinsInBag = 0
    }
    
    initLevel(map, tilesets) {}
}