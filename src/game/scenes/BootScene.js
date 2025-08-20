import Phaser from 'phaser';

export default class MapScene extends Phaser.Scene {
  constructor() {
    super('MapScene');
  }

  preload() {
    this.load.image('tiles', '/assets/roguelikeSheet_transparent.png'); // path to tileset image
    this.load.tilemapTiledJSON('map', '/assets/sample_indoor.tmj'); // path to map file
  }
  create() {
    const map = this.make.tilemap({ key: 'map' });
    const tileset = map.addTilesetImage('tileset_name_from_tiled', 'tiles');

    const layer = map.createLayer('Tile Layer 1', tileset, 0, 0);

    // Optional: camera bounds
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.startFollow(layer);
  }
}
