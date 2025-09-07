import Phaser from "phaser";

import mapJson from "../assets/map/map1.json";
import mapTest from "../assets/map/map2.json";

import player_static from "../assets/bob_static.png";
import player_left1 from "../assets/left_0_v2.png";
import player_left2 from "../assets/left_1_v2.png";
import player_right1 from "../assets/right_0_v2.png";
import player_right2 from "../assets/right_1_v2.png";

import guardImg from "../assets/guard.png";
import cameraLeft from "../assets/camera_left.png";
import cameraLeftRed from "../assets/camera_left_red.png";
import cameraRight from "../assets/camera_right.png";
import cameraRightRed from "../assets/camera_right_red.png";

import coins from "../assets/coins.png"

/*
import cameraImg from "../assets/camera.png";
import coinImg from "../assets/coin.png";
import tilesImg from "../assets/tiles.png";
import buttonImg from "../assets/button.png";
*/

export default class GameScene extends Phaser.Scene {
    constructor() {
        super("BootScene");
    }

    preload() {
        this.load.tilemapTiledJSON("map2", mapTest);
        this.load.tilemapTiledJSON("map1", mapJson);

        const context = require.context("../assets/map", false, /\.(png|PNG|jpe?g|gif)$/);

        context.keys().forEach((key) => {
            const fileName = key.replace("./", "");
            const assetKey = fileName.split(".")[0];
            this.load.image(assetKey, context(key));
        });

        this.load.image("player_static", player_static);
        this.load.image("player_left1", player_left1);
        this.load.image("player_left2", player_left2);
        this.load.image("player_right1", player_right1);
        this.load.image("player_right2", player_right2);

        this.load.image("guard", guardImg);

        this.load.image("camera_left", cameraLeft);
        this.load.image("camera_right", cameraRight);
        this.load.image("camera_left_red", cameraLeftRed);
        this.load.image("camera_right_red", cameraRightRed);

        this.load.image("coin", coins);
        this.load.image("tiles", player_static);
        this.load.image("button", player_static);

        // UI
        this.load.image("button", "/assets/button.png");
    }

    create() {
        this.scene.start("MenuScene");
    }
}
