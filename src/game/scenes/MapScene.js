import Phaser from 'phaser';

export default class MapScene extends Phaser.Scene {
  constructor(onShowProductList) {
    super('MapScene');
    this.onShowProductList = onShowProductList;
  }

  preload() {
    this.load.image('Interiors_free_32x32', '/assets/Interiors_free_32x32.png');
    this.load.image('Room_Builder_free_32x32', '/assets/Room_Builder_free_32x32.png');
    this.load.tilemapTiledJSON('store', '/assets/store.tmj');
    this.load.spritesheet('player', '/assets/Character/idle_32x32_2.png', {
      frameWidth: 32,
      frameHeight: 32,
    });
    //this.load.json('products', '/assets/products/dairy.json');
  }

  create(data) {
    const map = this.make.tilemap({ key: 'store' });
    const tileset1 = map.addTilesetImage('testing', 'Interiors_free_32x32');
    const tileset2 = map.addTilesetImage('room', 'Room_Builder_free_32x32');

    const floorLayer = map.createLayer('Floor', [tileset1, tileset2], 0, 0);
    const wallLayer = map.createLayer('wall', [tileset1, tileset2], 0, 0);
    const roofLayer = map.createLayer('roof', [tileset1, tileset2], 0, 0);
    const shelfLayer = map.createLayer('shelves', [tileset1, tileset2], 0, 0);

    // Enable tile collisions
    wallLayer.setCollisionByProperty({ collison: true });
    shelfLayer.setCollisionByProperty({ collison: true });

    // Create player
    const startX = map.tileToWorldX(5);
    const startY = map.tileToWorldY(12);
    this.physicsPlayer = this.physics.add.sprite(startX, startY);
    this.physicsPlayer.body.setSize(32, 32);
    this.physicsPlayer.setCollideWorldBounds(true);

    // Player visuals
    this.playerContainer = this.add.container(startX, startY - 16);
    this.playerHead = this.add.sprite(0, -16, 'player', 0);
    this.playerBody = this.add.sprite(0, 16, 'player', 5);
    this.playerContainer.add([this.playerBody, this.playerHead]);

    // Direction-based frame map
    this.directionFrames = {
      down: [3, 7],
      left: [2, 6],
      up: [1, 5],
      right: [0, 4],
    };

    // Input keys
    this.cursors = this.input.keyboard.createCursorKeys();
    this.WASD = this.input.keyboard.addKeys({
      up: Phaser.Input.Keyboard.KeyCodes.W,
      down: Phaser.Input.Keyboard.KeyCodes.S,
      left: Phaser.Input.Keyboard.KeyCodes.A,
      right: Phaser.Input.Keyboard.KeyCodes.D,
    });

    // Camera follow
    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.startFollow(this.physicsPlayer);

    // Add tile layer collision with player
    this.physics.add.collider(this.physicsPlayer, wallLayer);
    this.physics.add.collider(this.physicsPlayer, shelfLayer);

    // Load products from JSON
    this.productData = this.cache.json.get('products');

    // Shelf interaction zones (object layer)
    const shelfObjects = map.getObjectLayer('Shelves');
    this.shelves = this.physics.add.staticGroup();

    const debugGraphics = this.add.graphics();
    debugGraphics.lineStyle(2, 0x00ff00, 1);

    shelfObjects.objects.forEach((obj) => {
      const shelf = this.shelves.create(obj.x+(obj.width/2), obj.y +obj.height , null)
        .setOrigin(0, 0)
        .setSize(obj.width, obj.height)
        .setVisible(false);

      //debugGraphics.strokeRect(obj.x+(obj.width/2), obj.y+obj.height, obj.width, obj.height);
    });

    // Overlap detection
    this.nearShelf = false;
    this.physics.add.overlap(this.physicsPlayer, this.shelves, () => {
      this.nearShelf = true;
    });

    // Interact key
    this.interactKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.B);
    // Floor transition
    this.switchFloorKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.N);

    this.floorStartTime = this.time.now; // time in ms

  }

  update() {
    const speed = 100;
    const body = this.physicsPlayer.body;
    body.setVelocity(0);

    // Directional movement
    let direction = null;

    if (this.cursors.left.isDown || this.WASD.left.isDown) {
      body.setVelocityX(-speed);
      direction = 'left';
    } else if (this.cursors.right.isDown || this.WASD.right.isDown) {
      body.setVelocityX(speed);
      direction = 'right';
    }

    if (this.cursors.up.isDown || this.WASD.up.isDown) {
      body.setVelocityY(-speed);
      direction = 'up';
    } else if (this.cursors.down.isDown || this.WASD.down.isDown) {
      body.setVelocityY(speed);
      direction = 'down';
    }

    body.velocity.normalize().scale(speed);
    this.playerContainer.setPosition(this.physicsPlayer.x, this.physicsPlayer.y -16);

    // Set direction-based frame
    if (direction) {
      const [headFrame, bodyFrame] = this.directionFrames[direction];
      this.playerHead.setFrame(headFrame);
      this.playerBody.setFrame(bodyFrame);
    }

    // Reset and check shelf overlap
    this.nearShelf = false;
    this.physics.overlap(this.physicsPlayer, this.shelves, () => {
      this.nearShelf = true;
    });

    // Interact key press to show products
    if (Phaser.Input.Keyboard.JustDown(this.interactKey) && this.nearShelf) {
      if( this.onShowProductList) {
        this.onShowProductList();
      }
    }
    // Switch floor key press
    if (Phaser.Input.Keyboard.JustDown(this.switchFloorKey)) {
      const timeSpent = this.time.now - this.floorStartTime;
console.log(`⏱️ Time spent on ${this.scene.key}: ${Math.round(timeSpent / 1000)} seconds`);
  this.scene.start('MapScene2');
}
  }
}
