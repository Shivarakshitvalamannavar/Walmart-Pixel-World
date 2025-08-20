import Phaser from 'phaser';
import BootScene from './scenes/BootScene';
import MainScene from './scenes/MainScene';
import MapScene from './scenes/MapScene';

const config = {
  type: Phaser.AUTO,
  width: 800,
  height: 800,
  backgroundColor: '#dce0e3',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false,
    },
  },
  scene: [MapScene],
  parent: 'game-container',
};

export default config;
