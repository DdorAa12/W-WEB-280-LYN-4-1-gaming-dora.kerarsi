import Phaser from "phaser";

export default class LevelSelectScene extends Phaser.Scene {
    constructor() {
        super("LevelSelectScene");
    }

    create() {
        const { width, height } = this.scale;
        this.add.text(width/2, height/6, "Select a Level", { fontSize: "40px", color: "#fff" }).setOrigin(0.5);

        const levels = [1, 2, 3];

        levels.forEach((level, i) => {
            const x = width/2;
            const y = height/3 + i * 80;

            this.add.text(x, y, `Level ${level}`, { fontSize: "28px", backgroundColor: "#0077ff", padding: { x:20, y:10 }, color: "#fff" })
                .setOrigin(0.5)
                .setInteractive({ useHandCursor: true })
                .on("pointerdown", () => {
                    this.scene.start("GameScene", { level });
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
