import Phaser from "phaser";

// Charger la map JSON
import mapJson from "./assets/map1.json";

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
  // Charger la map
  this.load.tilemapTiledJSON("map1", mapJson);

  // Importer automatiquement toutes les images (PNG/JPG/GIF) du dossier assets
  const context = require.context("./assets", false, /\.(png|jpe?g|gif)$/);

  context.keys().forEach((key) => {
    const fileName = key.replace("./", ""); // ex: "interiors.png"
    const assetKey = fileName.split(".")[0]; // ex: "interiors"
    this.load.image(assetKey, context(key)); // context(key) = chemin Webpack
  });
}

function create() {
  const map = this.make.tilemap({ key: "map1" });

  // Associer automatiquement tous les tilesets définis dans le JSON
  const tilesets = map.tilesets.map((ts) =>
    map.addTilesetImage(ts.name, ts.name)
  );

  // --- Autoloader des layers ---
  mapJson.layers.forEach((layerData) => {
    if (layerData.type === "tilelayer") {
      const layer = map.createLayer(layerData.name, tilesets, 0, 0);
      console.log("✅ Layer créé:", layerData.name);
    }
    if (layerData.type === "objectgroup") {
      console.log("📦 Object Layer détecté:", layerData.name, layerData.objects);
    }
  });

  this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

  // Ajuster la caméra à la taille de la map
  this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);

  console.log("Tilesets chargés:", map.tilesets.map((t) => t.name));
}
