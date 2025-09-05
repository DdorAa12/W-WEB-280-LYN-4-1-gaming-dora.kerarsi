import Phaser from "phaser";

const config = {
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  backgroundColor: "#1d1d1d",
  scene: {
    preload,
    create,
  },
};

new Phaser.Game(config);

function preload() {
  this.load.image("bg", "https://labs.phaser.io/assets/sprites/phaser3-logo.png");
}

function create() {
  const { width, height } = this.scale;

  const bg = this.add.image(0, 0, "bg").setOrigin(0, 0);

  // Redimensionne pile à la taille de l’écran
  bg.setDisplaySize(width, height);
}
