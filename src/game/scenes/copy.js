import Phaser from 'phaser';

export default class MapScene extends Phaser.Scene {
  constructor() {
    super('MapScene');
  }

  preload() {
    this.load.image('roguelikeSheet_transparent', '/assets/roguelikeSheet_transparent.png');
    this.load.tilemapTiledJSON('indoormap.tmj', '/assets/indoormap.tmj');
    this.load.spritesheet('player', '/assets/Character/idle_32x32_2.png', {
      frameWidth: 32,
      frameHeight: 32,
    });
  }

  create() {
    const map = this.make.tilemap({ key: 'indoormap.tmj' });
    const tileset = map.addTilesetImage('roguelikeSheet_transparent', 'roguelikeSheet_transparent');

    // Create map layers
    map.createLayer('Floor', tileset, 0, 0);
    map.createLayer('Carpet', tileset, 0, 0);
    const object = map.createLayer('Objects', tileset, 0, 0);
    map.createLayer('Details', tileset, 0, 0);

    object.setCollisionByProperty({ collides: true });
    // Manually set tiles at [17,14], [18,14], [19,14] as collidable

    // Player setup
    const startX = map.tileToWorldX(15);
    const startY = map.tileToWorldY(12);
    this.playerContainer = this.add.container(startX, startY);
    this.physics.world.enable(this.playerContainer);

    this.playerHead = this.add.sprite(0, 0, 'player', 0);
    this.playerBody = this.add.sprite(0, 31, 'player', 5);
    this.playerContainer.setScale(0.5);
    this.playerContainer.add([this.playerBody, this.playerHead]);

    this.physics.add.collider(this.playerContainer, object);

    this.cameras.main.setBounds(0, 0, map.widthInPixels, map.heightInPixels);
    this.cameras.main.startFollow(this.playerContainer);

    this.cursors = this.input.keyboard.createCursorKeys();
    this.wasd = this.input.keyboard.addKeys('W,A,S,D');

    this.moveDelay = 150;
    this.lastMoveTime = 0;

    this.directionFrames = {
      down: [3, 7],
      left: [2, 6],
      up: [1, 5],
      right: [8, 4],
    };

    // 🖱️ Pointer click to get tile info
    this.input.on('pointerup', (pointer) => {
      const worldPoint = pointer.positionToCamera(this.cameras.main);
      const tileX = map.worldToTileX(worldPoint.x);
      const tileY = map.worldToTileY(worldPoint.y);

      const layers = ['Details', 'Objects', 'Carpet', 'Floor'];
      for (let layerName of layers) {
        const tile = map.getLayer(layerName).tilemapLayer.getTileAt(tileX, tileY);
        if (tile) {
          console.log(`🟩 Clicked tile at [${tileX}, ${tileY}] in layer "${layerName}"`);
          console.log(`🧱 Tile index: ${tile.index}`);
          console.log(`🛠️ Tile properties:`, tile.properties);
          return;
        }
      }

      console.log(`⬜ Clicked empty space at [${tileX}, ${tileY}]`);
    });
  }

  update(time) {
    if (time - this.lastMoveTime < this.moveDelay) return;

    const { left, right, up, down } = this.cursors;
    const { W, A, S, D } = this.wasd;

    let dir = null;

    if (left.isDown || A.isDown) dir = 'left';
    else if (right.isDown || D.isDown) dir = 'right';
    else if (up.isDown || W.isDown) dir = 'up';
    else if (down.isDown || S.isDown) dir = 'down';

    if (dir) {
      const [headFrame, bodyFrame] = this.directionFrames[dir];
      this.playerHead.setFrame(headFrame);
      this.playerBody.setFrame(bodyFrame);

      switch (dir) {
        case 'left': this.playerContainer.x -= 16; break;
        case 'right': this.playerContainer.x += 16; break;
        case 'up': this.playerContainer.y -= 16; break;
        case 'down': this.playerContainer.y += 16; break;
      }

      this.lastMoveTime = time;
    }
  }
}
