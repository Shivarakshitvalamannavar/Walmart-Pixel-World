// import React, { useEffect, useRef } from 'react';
// import Phaser from 'phaser';
// import MapScene from '../game/scenes/MapScene'; // your scene file
// import secondFLoor from '../game/scenes/secondFloor';
// export default function GameCanvas() {
//   const gameRef = useRef(null);

//   useEffect(() => {
//     if (!gameRef.current) {
//       gameRef.current = new Phaser.Game({
//         type: Phaser.AUTO,
//         width: 1000,
//         height: 1000,
//         parent: 'game-container',
//         physics: {
//           default: 'arcade',
//         },
//         scene: [
//           new MapScene(onShowProductList),
//         new secondFLoor(onNpcDialogChange)], // start with map scene
//       });
//     }

//     return () => {
//       if (gameRef.current) {
//         gameRef.current.destroy(true);
//         gameRef.current = null;
//       }
//     };
//   }, []);

//   return <div id="game-container" />;
// }
// import { useEffect } from 'react';
// import Phaser from 'phaser';
// import MapScene from '../game/scenes/MapScene';
// import secondFLoor from '../game/scenes/secondFloor';

// export default function GameCanvas({ onShowProductList }) {
//   useEffect(() => {
//     const config = {
//       type: Phaser.AUTO,
//       width:1000,
//       height:1000,
//       parent: 'phaser-container',
//       physics: {
//         default: 'arcade',
//         arcade: {
//           debug: false,
//         },
//       },
//       scene: [new MapScene(onShowProductList),secondFLoor],
//     };

//     const game = new Phaser.Game(config);
//     return () => game.destroy(true);
//   }, [onShowProductList]);

//   return <div id="phaser-container" />;
// }

import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import MapScene from '../game/scenes/MapScene';
import secondFLoor from '../game/scenes/secondFloor';
import ThirdFloor from '../game/scenes/ThirdFloor';
import FourthFloor from '../game/scenes/FourthFloor';
const GameCanvas = ({ onShowProductList, onNpcDialogChange}) => {
  const gameRef = useRef(null);

  useEffect(() => {
    if (gameRef.current) return; // only create game once

    const config = {
      type: Phaser.AUTO,
      width: 1000,
      height: 1000,
      parent: 'phaser-container',
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 0 },
          debug: false
        }
      },
      scene: [
        new MapScene(onShowProductList),
        new secondFLoor(onNpcDialogChange) // pass handler
        , new ThirdFloor() ,
        new FourthFloor()// pass handler for third floor
      ]
    };

    gameRef.current = new Phaser.Game(config);
  }, []);

  return <div id="phaser-container" />;
};

export default GameCanvas;
