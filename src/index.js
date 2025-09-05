import Phaser from "phaser";
import tiles from "./assets/interiors.png";
import mapJson from "./assets/map.json";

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
  this.load.image("tiles", tiles);
  this.load.tilemapTiledJSON("map", mapJson);
}

function create() {
  
  // Redimensionne pile à la taille de l’écran
    const map = this.make.tilemap({ key: "map" });

  // Associer le tileset utilisé dans Tiled
  const tileset = map.addTilesetImage("interiors", "tiles");

  // Créer un calque (le premier de ta map)
  const layer = map.createLayer("Calque 1", tileset, 0, 0);

  // Ajuster la caméra à la taille de la map
  this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
  console.log("Tilesets:", map.tilesets);


}
