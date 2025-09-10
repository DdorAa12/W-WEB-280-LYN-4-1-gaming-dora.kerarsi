import Phaser from "phaser";
import Map_1 from "./maps/Map_1.js";
import Map_2 from "./maps/Map_2.js";

export default class LevelSelectScene extends Phaser.Scene {
    constructor() {
        super("LevelSelectScene");
    }

    create() {
        const { width, height } = this.scale;

        // Titre
        this.add.text(width / 2, height / 6, "Select a Level", { 
            fontSize: "40px", 
            color: "#fff" 
        }).setOrigin(0.5);

        const levelScenes = {
            1: Map_1,
            2: Map_2,
        };

        // Dimensions des cartes
        const cardWidth = 220;
        const cardHeight = 140;
        const spacing = 80;
        const numCards = Object.keys(levelScenes).length;
        const totalWidth = (numCards * cardWidth) + ((numCards - 1) * spacing);
        const startX = (width - totalWidth) / 2 + cardWidth / 2;
        const y = height / 2;

        // Création des cartes
        Object.entries(levelScenes).forEach(([level, SceneClass], i) => {
            const x = startX + i * (cardWidth + spacing);

            // Carte rectangle
            const card = this.add.rectangle(x, y, cardWidth, cardHeight, 0x0077ff)
                .setStrokeStyle(4, 0xffffff)
                .setInteractive({ useHandCursor: true });

            // Texte "Level X"
            this.add.text(x, y, `$ Level ${level}`, { 
                fontSize: "28px", 
                color: "#fff" 
            }).setOrigin(0.5);

            // Effets hover et clic
            card.on("pointerover", () => card.setFillStyle(0x3399ff));
            card.on("pointerout", () => card.setFillStyle(0x0077ff));
            card.on("pointerdown", () => {
                this.scene.start(SceneClass.name);
            });
        });

        // Bouton retour
        
    }
}
