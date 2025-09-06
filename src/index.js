import Phaser from "phaser";

// Map
import mapJson from "./assets/map1.json";

// Tilesets (tous les PNG que ton map1.json référence)
import interiors from "./assets/interiors.png";
import textures from "./assets/textures_02_08_25.png";
import brick1a from "./assets/BRICK_1A.PNG";
import brick3b from "./assets/BRICK_3B.PNG";
import brick3d from "./assets/BRICK_3D.PNG";
import brick6d from "./assets/BRICK_6D.PNG";
import wood1c from "./assets/WOOD_1C.PNG";
import paper1f from "./assets/PAPER_1F.PNG";
import paper1e from "./assets/PAPER_1E.PNG";
import  

const config = {
  type: Phaser.AUTO,
  width: window.innerWidth,
  height: window.innerHeight,
  scene: {
    preload,
    create,
  },
};

new Phaser.Game(config);

function preload() {
  // Charger tous les tilesets avec des clés explicites
  this.load.image("interiors", interiors);
  this.load.image("textures_02_08_25", textures);
  this.load.image("BRICK_1A", brick1a);
  this.load.image("BRICK_3B", brick3b);
  this.load.image("BRICK_3D", brick3d);
  this.load.image("BRICK_6D", brick6d);
  this.load.image("WOOD_1C", wood1c);
  this.load.image("PAPER_1F", paper1f);
  this.load.image("PAPER_1E", paper1e);

  // Charger la map
  this.load.tilemapTiledJSON("map1", mapJson);
}

function create() {
  const map = this.make.tilemap({ key: "map1" });

  // Associer chaque tileset (nom exact du JSON, clé Phaser du preload)
  const ts1 = map.addTilesetImage("interiors", "interiors");
  const ts2 = map.addTilesetImage("textures_02_08_25", "textures_02_08_25");
  const ts3 = map.addTilesetImage("BRICK_1A", "BRICK_1A");
  const ts4 = map.addTilesetImage("BRICK_3B", "BRICK_3B");
  const ts5 = map.addTilesetImage("BRICK_3D", "BRICK_3D");
  const ts6 = map.addTilesetImage("BRICK_6D", "BRICK_6D");
  const ts7 = map.addTilesetImage("WOOD_1C", "WOOD_1C");
  const ts8 = map.addTilesetImage("PAPER_1F", "PAPER_1F");
  const ts9 = map.addTilesetImage("PAPER_1E", "PAPER_1E");

  // Créer le calque principal (bg dans ton JSON)
  const layer = map.createLayer("bg", [ts1, ts2, ts3, ts4, ts5, ts6, ts7, ts8, ts9], 0, 0);

  // Ajuster la caméra à la taille de la map
  this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

  console.log("Tilesets chargés:", map.tilesets.map(t => t.name));
}
