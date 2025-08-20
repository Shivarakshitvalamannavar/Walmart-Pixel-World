import Phaser from 'phaser';

export default class MapScene extends Phaser.Scene {
  constructor() {
    super('MapScene');
  }

  preload() {
    this.load.image('interiors_free_32x32', '/assets/interiors_free_32x32.png');
    this.load.image('Room_Builder_free_32x32', '/assets/Room_Builder_free_32x32.png');
    this.load.tilemapTiledJSON('store', '/assets/store.tmj');
    this.load.spritesheet('player', '/assets/Character/idle_32x32_2.png', {
      frameWidth: 32,
      frameHeight: 32,
    });
  }

  create() {
    const map = this.make.tilemap({ key: 'store' });
    const tileset = map.addTilesetImage('roguelikeSheet_transparent', 'roguelikeSheet_transparent');

    // Create map layers
    map.createLayer('Floor', tileset, 0, 0);
    map.createLayer('Carpet', tileset, 0, 0);
    const objectLayer = map.createLayer('Objects', tileset, 0, 0);
    map.createLayer('Details', tileset, 0, 0);

    // Enable collision on tiles with 'collides' property
    objectLayer.setCollisionByProperty({ collides: true });

  const collidingTiles = this.objectLayer.filterTiles(tile => tile.properties.collides);
  console.log('Marked collidable tiles count:', collidingTiles.length);

    // Store for use in update
    this.map = map;
    this.objectLayer = objectLayer;

    // Starting tile coordinates
    const startX = map.tileToWorldX(15);
    const startY = map.tileToWorldY(12);

    // Create physics-enabled invisible player
    this.physicsPlayer = this.physics.add.sprite(startX, startY, null);
    this.physicsPlayer.body.setSize(16, 16); // Adjust if needed
    this.physicsPlayer.setCollideWorldBounds(true);

    // Create modular player container (just visual)
    this.playerContainer = this.add.container(startX, startY);
    this.playerHead = this.add.sprite(0, 0, 'player', 0);
    this.playerBody = this.add.sprite(0, 31, 'player', 5);
    this.playerContainer.setScale(0.5);
    this.playerContainer.add([this.playerBody, this.playerHead]);

    // Follow physics player
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.startFollow(this.physicsPlayer);

    // Set up collision
   
  }

  
}
