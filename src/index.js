import BootScene from './scenes/BootScene.js';
import MenuScene from './scenes/MenuScene.js';
import LevelSelectScene from './scenes/LevelSelectScene.js';
import GameScene from './scenes/GameScene.js';

const config = {
    type: Phaser.AUTO,
    parent: "game-container",
    width: window.innerWidth,
    height: window.innerHeight,
    physics: { default: "arcade", arcade: { fps: 60, timeScale: 1, gravity: { y: 0 }, debug: true } },
    fps: {
        target: 60,
        forceSetTimeOut: true
    },
    scene: [BootScene, MenuScene, LevelSelectScene, GameScene]
};

const game = new Phaser.Game(config);

window.addEventListener('resize', () => {
    game.scale.resize(window.innerWidth, window.innerHeight);
});
