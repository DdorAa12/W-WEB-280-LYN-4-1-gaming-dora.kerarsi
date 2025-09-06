import Phaser from "phaser";

export default class MenuScene extends Phaser.Scene {
    constructor() {
        super("MenuScene");
    }

    create() {
        const { width, height } = this.scale;

        this.add.text(width/2, height/3, "Bob The Robber", { fontSize: "48px", color: "#fff" }).setOrigin(0.5);

        // Bouton pour sélectionner le niveau
        const button = this.add.text(width/2, height/2, "Select Level", { fontSize: "32px", backgroundColor: "#00aa00", padding: { x:20, y:10 } })
            .setOrigin(0.5)
            .setInteractive({ useHandCursor: true })
            .on("pointerdown", () => this.scene.start("LevelSelectScene"));
    }
}
