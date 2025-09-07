import GameScene from "../GameScene.js";
import mapJson1 from "../../assets/map/map1.json";
import DialogueManager from "../DialogueManager.js";

export default class Map_1 extends GameScene {
    constructor() {
        super("Map_1", "map1", mapJson1);

        this.coinsData = [
            { x: 200, y: 150 },
            { x: 300, y: 250 },
            { x: 800, y: 500 },
        ];

        this.guardsData = [
            {
                x: 230, y: 680,
                path: [
                    {x:230,y:680},
                    {x:400,y:680}
                ],
                speed: 80
            }
        ];

        this.camerasData = [
            { x: 400, y: 180, texture: "camera_left", speed: 5, visionWidth: 150, visionHeight: 100 },
            { x: 900, y: 180, texture: "camera_left", speed: 8, visionWidth: 150, visionHeight: 100 },
            { x: 450, y: 430, texture: "camera_left", speed: 8, visionWidth: 150, visionHeight: 100 },
            { x: 450, y: 685, texture: "camera_left", speed: 5, visionWidth: 180, visionHeight: 100 },
        ];
    }

    initLevel(map, tilesets) {
        this.dialogue = new DialogueManager(this);

        this.dialogue.show("Bienvenue cambrioleur !", this.player, 3000);
        this.dialogue.show("Ton objectif : voler le butin", this.player, 4000);
        this.dialogue.show("… et t'échapper par la sortie", this.player, 3000);
    }
}
