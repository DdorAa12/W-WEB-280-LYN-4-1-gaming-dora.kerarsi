import Phaser from "phaser";
import Map_1 from "./maps/Map_1.js";
import Map_2 from "./maps/Map_2.js"; // si tu as d'autres maps
import Map_3 from "./maps/Map_1.js";

export default class LevelSelectScene extends Phaser.Scene {
    constructor() {
        super("LevelSelectScene");
    }

    create() {
        const { width, height } = this.scale;
        this.add.text(width/2, height/6, "Select a Level", { fontSize: "40px", color: "#fff" }).setOrigin(0.5);

        const levelScenes = {
            1: Map_1,
            2: Map_2,
            3: Map_3
        };

        Object.entries(levelScenes).forEach(([level, SceneClass], i) => {
            const x = width/2;
            const y = height/3 + i * 80;

            this.add.text(x, y, `Level ${level}`, { fontSize: "28px", backgroundColor: "#0077ff", padding: { x:20, y:10 }, color: "#fff" })
                .setOrigin(0.5)
                .setInteractive({ useHandCursor: true })
                .on("pointerdown", () => {
                    // Lancer directement la scène de la map
                    this.scene.start(SceneClass.name);
                });
        });

        this.add.text(width/2, height - 100, "Back", { 
            fontSize: "28px", backgroundColor: "#ff0000", padding: { x:20, y:10 }, color: "#fff" 
        })
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on("pointerdown", () => this.scene.start("MenuScene"));
    }
}
