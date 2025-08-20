import Phaser from 'phaser';

export default class MapScene extends Phaser.Scene {
  constructor() {
    super('MapScene');
  }

  preload() {
    this.load.image('Interiors_free_32x32', '/assets/Interiors_free_32x32.png');
    this.load.image('Room_Builder_free_32x32', '/assets/Room_Builder_free_32x32.png');
    this.load.tilemapTiledJSON('store', '/assets/store.tmj');
    this.load.spritesheet('player', '/assets/Character/idle_32x32_2.png', {
      frameWidth: 32,
      frameHeight: 32,
    });
  }

  create() {
    const map = this.make.tilemap({ key: 'store' });

    const tileset1 = map.addTilesetImage('testing', 'Interiors_free_32x32');
    const tileset2 = map.addTilesetImage('room', 'Room_Builder_free_32x32');

    const floorLayer = map.createLayer('Floor', [tileset1, tileset2], 0, 0);
    const roofLayer = map.createLayer('roof', [tileset1, tileset2], 0, 0);
    const wallLayer = map.createLayer('wall', [tileset1, tileset2], 0, 0);

    // Set collision on tiles with property { collides: true }
    wallLayer.setCollisionByProperty({ collison: true });

    // Starting position from tile (5, 12)
    const startX = map.tileToWorldX(5);
    const startY = map.tileToWorldY(12);

    // Physics player (invisible, used for collisions & camera follow)
    this.physicsPlayer = this.physics.add.sprite(startX, startY);
    this.physicsPlayer.body.setSize(32, 32); // character is 32x32
    this.physicsPlayer.setCollideWorldBounds(true);

    // Create visual container, offset by -16 to align with physics box
    this.playerContainer = this.add.container(startX, startY - 30);
    this.playerHead = this.add.sprite(0, -16, 'player', 0);  // top part
    this.playerBody = this.add.sprite(0, 16, 'player', 5);   // bottom part
    this.playerContainer.add([this.playerBody, this.playerHead]);


    // Keyboard input
    this.cursors = this.input.keyboard.createCursorKeys();
    this.WASD = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D
    });

    // Follow player with camera
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.startFollow(this.physicsPlayer);

    // Collision with wall layer
    this.physics.add.collider(this.physicsPlayer, wallLayer, (player, tile) => {
      console.log('Collision occurred with tile at:', tile.x, tile.y);
    });
  }

  update() {
    const speed = 100;
    const body = this.physicsPlayer.body;

    body.setVelocity(0);

    // Movement input
    if (this.cursors.left.isDown || this.WASD.left.isDown) {
      body.setVelocityX(-speed);
    } else if (this.cursors.right.isDown || this.WASD.right.isDown) {
      body.setVelocityX(speed);
    }

    if (this.cursors.up.isDown || this.WASD.up.isDown) {
      body.setVelocityY(-speed);
    } else if (this.cursors.down.isDown || this.WASD.down.isDown) {
      body.setVelocityY(speed);
    }

    // Normalize diagonal speed
    body.velocity.normalize().scale(speed);

    // Sync visual sprite container with physics position
    this.playerContainer.setPosition(this.physicsPlayer.x, this.physicsPlayer.y-30);
  }
}
