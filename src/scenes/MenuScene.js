import Phaser from "phaser";
import Map_1 from "./maps/Map_1.js";
import Map_2 from "./maps/Map_2.js";
import bg from "../assets/BobTheRobber.jpg";

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super("MenuScene"); // le nom de la scène reste "MenuScene"
    }
    preload() {
        this.load.image("bg", bg);
    }

    create() {
        const { width, height } = this.scale;

        this.add.image(this.scale.width / 2, this.scale.height / 2, "bg")
            .setOrigin(0.5)
            .setDisplaySize(this.scale.width, this.scale.height);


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

            const card = this.add.rectangle(x, y, cardWidth, cardHeight, 0x228B22) // vert foncé
                .setStrokeStyle(4, 0x90EE90) // contour vert clair
                .setOrigin(0.5)
                .setInteractive({ useHandCursor: true });

            // Texte "Level"
            const label = this.add.text(x, y, ` $ Level ${level}`, {
                fontSize: "28px",
                color: "#fff"
            }).setOrigin(0.5);

            // Effet hover → agrandir
            card.on("pointerover", () => {
                this.tweens.add({
                    targets: [card, label], // on agrandit la carte ET son texte
                    scale: 1.1,
                    duration: 150,
                    ease: "Power2"
                });
            });

            card.on("pointerout", () => {
                this.tweens.add({
                    targets: [card, label],
                    scale: 1,
                    duration: 150,
                    ease: "Power2"
                });
            });

            card.on("pointerdown", () => {
                this.scene.start(SceneClass.name);
            });
        });
    }
}