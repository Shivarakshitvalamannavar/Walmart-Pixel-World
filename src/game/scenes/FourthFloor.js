import Phaser from 'phaser';

export default class MapScene4 extends Phaser.Scene {

    constructor(onNpcDialogChange) {
    super('MapScene4');
    this.onNpcDialogChange = onNpcDialogChange;
  }

preload() {
    this.load.image('Interiors_free_32x32', '/assets/Interiors_free_32x32.png');
    this.load.image('Room_Builder_free_32x32', '/assets/Room_Builder_free_32x32.png');
    this.load.tilemapTiledJSON('store4', '/assets/FourthFloor.tmj');
    this.load.spritesheet('player', '/assets/Character/idle_32x32_2.png', { frameWidth: 32, frameHeight: 32 });
    this.load.spritesheet('npc', '/assets/Character/Adam_idle_16x16.png', { frameWidth: 16, frameHeight: 16 });
    this.load.spritesheet('Cashier', '/assets/Character/Alex_idle_16x16.png', { frameWidth: 16, frameHeight: 16 });
  }

  create() {
      const map = this.make.tilemap({ key: 'store4' });
      const tileset1 = map.addTilesetImage('objects', 'Interiors_free_32x32');
      const tileset2 = map.addTilesetImage('room', 'Room_Builder_free_32x32');
  
      const floorLayer = map.createLayer('Floor', [tileset1, tileset2], 0, 0);
      const wallLayer = map.createLayer('Walls', [tileset1, tileset2], 0, 0);
      const roofLayer = map.createLayer('Roof', [tileset1, tileset2], 0, 0);
      const shelfLayer = map.createLayer('shelves', [tileset1, tileset2], 0, 0);
      //const pillowLayer = map.createLayer('pillows', [tileset1, tileset2], 0, 0);
      const counterLayer = map.createLayer('counter', [tileset1, tileset2], 0, 0);
  
      wallLayer.setCollisionByProperty({ collision: true });
      shelfLayer.setCollisionByProperty({ collision: true });
      counterLayer.setCollisionByProperty({ collision: true });
  
      // NPC 1
      const npcX = map.tileToWorldX(16);
      const npcY = map.tileToWorldY(8);
      this.npc1 = this.physics.add.sprite(npcX, npcY);
      this.npc1.setCollideWorldBounds(true);
      this.npc1.body.setSize(16, 16);
      this.npc1.setImmovable(true);
  
      this.npcContainer1 = this.add.container(this.npc1.x, this.npc1.y - 8);
      const npcHead1 = this.add.sprite(0, -8, 'npc', 3);
      const npcBody1 = this.add.sprite(0, 8, 'npc', 7);
      this.npcContainer1.add([npcBody1, npcHead1]);
      this.npcContainer1.setScale(2);
  
      // Cashier 1
      const cashier1X = map.tileToWorldX(8.5);
      const cashier1Y = map.tileToWorldY(12.8);
      this.cashier1 = this.physics.add.sprite(cashier1X, cashier1Y);
      this.cashier1.setCollideWorldBounds(true);
      this.cashier1.body.setSize(16, 16);
      this.cashier1.setImmovable(true);
  
      this.cashierContainer1 = this.add.container(this.cashier1.x, this.cashier1.y - 8);
      const cashierHead1 = this.add.sprite(0, -8, 'Cashier', 3);
      const cashierBody1 = this.add.sprite(0, 8, 'Cashier', 7);
      this.cashierContainer1.add([cashierBody1, cashierHead1]);
      this.cashierContainer1.setScale(2);
  
      // Cashier 2
      const cashier2X = map.tileToWorldX(21.5);
      const cashier2Y = map.tileToWorldY(12.8);
      this.cashier2 = this.physics.add.sprite(cashier2X, cashier2Y);
      this.cashier2.setCollideWorldBounds(true);
      this.cashier2.body.setSize(16, 16);
      this.cashier2.setImmovable(true);
  
      this.cashierContainer2 = this.add.container(this.cashier2.x, this.cashier2.y - 8);
      const cashierHead2 = this.add.sprite(0, -8, 'Cashier', 3);
      const cashierBody2 = this.add.sprite(0, 8, 'Cashier', 7);
      this.cashierContainer2.add([cashierBody2, cashierHead2]);
      this.cashierContainer2.setScale(2);
  
      // Player
      const startX = map.tileToWorldX(6);
      const startY = map.tileToWorldY(12);
      this.physicsPlayer = this.physics.add.sprite(startX, startY);
      this.physicsPlayer.body.setSize(32, 32);
      this.physicsPlayer.setCollideWorldBounds(true);
  
      this.playerContainer = this.add.container(startX, startY - 16);
      this.playerHead = this.add.sprite(0, -16, 'player', 0);
      this.playerBody = this.add.sprite(0, 16, 'player', 5);
      this.playerContainer.add([this.playerBody, this.playerHead]);
  
      this.directionFrames = {
        down: [3, 7],
        left: [2, 6],
        up: [1, 5],
        right: [0, 4],
      };
  
      this.cursors = this.input.keyboard.createCursorKeys();
      this.WASD = this.input.keyboard.addKeys({
        up: Phaser.Input.Keyboard.KeyCodes.W,
        down: Phaser.Input.Keyboard.KeyCodes.S,
        left: Phaser.Input.Keyboard.KeyCodes.A,
        right: Phaser.Input.Keyboard.KeyCodes.D,
      });
  
      this.interactKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.B);
      this.switchFloorKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.P);
      this.floorStartTime = this.time.now;
  
      this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
      this.cameras.main.startFollow(this.physicsPlayer);
  
      this.physics.add.collider(this.physicsPlayer, wallLayer);
      this.physics.add.collider(this.physicsPlayer, shelfLayer);
      this.physics.add.collider(this.physicsPlayer, counterLayer);
  
      this.nearNpc = false;
  
      this.switchFloorKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.P);
      this.nextFloorKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.N);
      this.floorStartTime = this.time.now;
    }
  
    update() {
      const speed = 150;
      const player = this.physicsPlayer;
      const cursors = this.cursors;
  
      player.setVelocity(0);
  
      let direction = null;
  
      if (cursors.left.isDown || this.WASD.left.isDown) {
        player.setVelocityX(-speed);
        direction = 'left';
      } else if (cursors.right.isDown || this.WASD.right.isDown) {
        player.setVelocityX(speed);
        direction = 'right';
      }
  
      if (cursors.up.isDown || this.WASD.up.isDown) {
        player.setVelocityY(-speed);
        direction = 'up';
      } else if (cursors.down.isDown || this.WASD.down.isDown) {
        player.setVelocityY(speed);
        direction = 'down';
      }
  
      player.body.velocity.normalize().scale(speed);
  
      // ✅ You missed this — keep the container synced
      this.playerContainer.setPosition(player.x, player.y - 16);
  
      if (direction) {
        const [headFrame, bodyFrame] = this.directionFrames[direction];
        this.playerHead.setFrame(headFrame);
        this.playerBody.setFrame(bodyFrame);
      }
  
      if (Phaser.Input.Keyboard.JustDown(this.switchFloorKey)) {
            const timeSpent = this.time.now - this.floorStartTime;
            console.log(`⏱️ Time spent on ${this.scene.key}: ${Math.round(timeSpent / 1000)} seconds`);
            this.scene.start('MapScene3');
          }
      
          if (Phaser.Input.Keyboard.JustDown(this.nextFloorKey)) {
            const timeSpent = this.time.now - this.floorStartTime;
            console.log(`⏱️ Time spent on ${this.scene.key}: ${Math.round(timeSpent / 1000)} seconds`);
            this.scene.start('MapScene');
          }
    }

}