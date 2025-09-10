import GameScene from "../GameScene.js";
import mapJson1 from "../../assets/map/map2.json";
import DialogueManager from "../DialogueManager.js";

export default class Map_2 extends GameScene {
    constructor() {
        super("Map_2", "map2", mapJson1);
        
        this.coinsData = [
            { x: 200, y: 150 }
        ];

        this.guardsData = [
            {
                x: 300, y: 600,
                path: [
                    {x:300,y:600},
                    {x:500,y:600}
                ] 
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

        this.dialogue.show("👋 Bienvenue cambrioleur V2 !", this.player, 3000);
        this.dialogue.show("Ton objectif : voler le butin 💰", this.player, 4000);
        this.dialogue.show("… et t'échapper par la sortie 🚪", this.player, 3000);

    
    }
}
